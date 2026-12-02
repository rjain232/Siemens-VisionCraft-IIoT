param(
  [string]$InstanceName = "PLC_CPU1_MB",
  [string]$DllPath = "C:\Program Files (x86)\Common Files\Siemens\PLCSIMADV\API\4.0\Siemens.Simatic.Simulation.Runtime.Api.x64.dll"
)

$ErrorActionPreference = "Stop"

try {
  Add-Type -Path $DllPath
  $plc = [Siemens.Simatic.Simulation.Runtime.SimulationRuntimeManager]::CreateInterface($InstanceName)
  $state = $plc.OperatingState.ToString()
  Write-Output (@{ event = "ready"; instance = $InstanceName; state = $state } | ConvertTo-Json -Compress)
} catch {
  Write-Output (@{ event = "error"; message = $_.Exception.Message } | ConvertTo-Json -Compress)
  exit 1
}

while ($line = [Console]::In.ReadLine()) {
  if ([string]::IsNullOrWhiteSpace($line)) { continue }
  try {
    $cmd = $line | ConvertFrom-Json
    $id = $cmd.id
    $op = $cmd.op
    $tag = $cmd.tag
    $type = if ($cmd.type) { $cmd.type } else { "Bool" }

    if ($op -eq "read") {
      $val = switch ($type) {
        "Bool"   { $plc.ReadBool($tag) }
        "Int32"  { $plc.ReadInt32($tag) }
        "UInt32" { $plc.ReadUInt32($tag) }
        "Int16"  { $plc.ReadInt16($tag) }
        "Float"  { $plc.ReadFloat($tag) }
        "Double" { $plc.ReadDouble($tag) }
        "String" { $plc.ReadString($tag) }
        default  { $plc.ReadBool($tag) }
      }
      Write-Output (@{ id = $id; ok = $true; tag = $tag; value = $val } | ConvertTo-Json -Compress)
    } elseif ($op -eq "write") {
      switch ($type) {
        "Bool"   { $plc.WriteBool($tag, [bool]$cmd.value) }
        "Int32"  { $plc.WriteInt32($tag, [int32]$cmd.value) }
        "UInt32" { $plc.WriteUInt32($tag, [uint32]$cmd.value) }
        "Int16"  { $plc.WriteInt16($tag, [int16]$cmd.value) }
        "Float"  { $plc.WriteFloat($tag, [single]$cmd.value) }
        "Double" { $plc.WriteDouble($tag, [double]$cmd.value) }
        "String" { $plc.WriteString($tag, [string]$cmd.value) }
        default  { $plc.WriteBool($tag, [bool]$cmd.value) }
      }
      Write-Output (@{ id = $id; ok = $true; tag = $tag; value = $cmd.value } | ConvertTo-Json -Compress)
    } else {
      Write-Output (@{ id = $id; ok = $false; error = "Unknown op: $op" } | ConvertTo-Json -Compress)
    }
  } catch {
    Write-Output (@{ id = $cmd.id; ok = $false; error = $_.Exception.Message } | ConvertTo-Json -Compress)
  }
}
