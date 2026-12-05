// Multi-Cloud IIoT Bridge (Azure IoT Hub, AWS IoT Core, Google Cloud Pub/Sub)
// Configure via environment variables:
//   AZURE_IOTHUB_CONN_STR
//   AWS_IOT_ENDPOINT, AWS_IOT_CERT_PATH, AWS_IOT_KEY_PATH, AWS_IOT_CA_PATH, AWS_IOT_TOPIC
//   GCP_PROJECT_ID, GCP_PUBSUB_TOPIC

let azureClient = null;
let awsConnection = null;
let gcpTopic = null;

async function initCloudBridge() {
  // 1. Azure IoT Hub
  if (process.env.AZURE_IOTHUB_CONN_STR) {
    try {
      const { Client } = require('azure-iot-device');
      const { Mqtt } = require('azure-iot-device-mqtt');
      azureClient = Client.fromConnectionString(process.env.AZURE_IOTHUB_CONN_STR, Mqtt);
      await azureClient.open();
      console.log('[CloudBridge] Connected to Azure IoT Hub');
    } catch (e) {
      console.warn('[CloudBridge] Azure init skipped:', e.message);
    }
  }

  // 2. AWS IoT Core
  if (process.env.AWS_IOT_ENDPOINT && process.env.AWS_IOT_CERT_PATH && process.env.AWS_IOT_KEY_PATH) {
    try {
      const { iot, mqtt } = require('aws-iot-device-sdk-v2');
      const cfg = iot.AwsIotMqttConnectionConfigBuilder.new_mtls_builder_from_path(
        process.env.AWS_IOT_CERT_PATH,
        process.env.AWS_IOT_KEY_PATH
      )
        .with_endpoint(process.env.AWS_IOT_ENDPOINT)
        .with_client_id(process.env.AWS_IOT_CLIENT_ID || 'visioncraft-edge-1')
        .build();
      const client = new mqtt.MqttClient();
      awsConnection = client.new_connection(cfg);
      await awsConnection.connect();
      console.log('[CloudBridge] Connected to AWS IoT Core');
    } catch (e) {
      console.warn('[CloudBridge] AWS init skipped:', e.message);
    }
  }

  // 3. Google Cloud Pub/Sub
  if (process.env.GCP_PUBSUB_TOPIC) {
    try {
      const { PubSub } = require('@google-cloud/pubsub');
      const pubsub = new PubSub({ projectId: process.env.GCP_PROJECT_ID });
      gcpTopic = pubsub.topic(process.env.GCP_PUBSUB_TOPIC);
      console.log('[CloudBridge] Ready for GCP Pub/Sub:', process.env.GCP_PUBSUB_TOPIC);
    } catch (e) {
      console.warn('[CloudBridge] GCP init skipped:', e.message);
    }
  }
}

async function publishTelemetry(payload) {
  const json = JSON.stringify({ ...payload, ts: new Date().toISOString() });
  if (azureClient) {
    try {
      const { Message } = require('azure-iot-device');
      await azureClient.sendEvent(new Message(json));
    } catch (_) {}
  }
  if (awsConnection) {
    try {
      const { mqtt } = require('aws-iot-device-sdk-v2');
      await awsConnection.publish(process.env.AWS_IOT_TOPIC || 'visioncraft/opcua', json, mqtt.QoS.AtLeastOnce);
    } catch (_) {}
  }
  if (gcpTopic) {
    try {
      await gcpTopic.publishMessage({ data: Buffer.from(json) });
    } catch (_) {}
  }
}

module.exports = { initCloudBridge, publishTelemetry };
