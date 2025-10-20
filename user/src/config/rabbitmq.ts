import amqplib from "amqplib";

let channel: amqplib.Channel;

export const connectRabbitMQ = async () => {
    try {
        const connection = await amqplib.connect({
            protocol: "amqp",
            hostname: process.env.RABBITMQ_HOST,
            port: 5672,
            username: process.env.RABBITMQ_USERNAME,
            password: process.env.RABBITMQ_PASSWORD,
        });

        channel = await connection.createChannel(); // createChannel() is called to create a new channel on that connection. The channel is used to send and receive messages.
        console.log("✅ Connected to RabbitMQ");
    } catch (error) {
        console.error("Failed to connect to RabbitMQ", error);
        // process.exit(1); // Uncomment if you want to exit the process on failure
    }
};

export const publishToQueue = async (queueName: string, message: any) => { //This function is used to send a message to a RabbitMQ queue.
    if (!channel) {
        console.error("RabbitMQ channel is not initialized");
        return;
    }

    try {
        await channel.assertQueue(queueName, { durable: true }); //assertQueue(queueName, { durable: true }): This method ensures that the queue exists. If the queue doesn’t exist, it will be created. The durable: true option ensures that the queue survives server restarts. This means the queue will not be lost when RabbitMQ restarts.
        channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
            persistent: true
        });
        /*
        After ensuring the queue exists, this method sends a message to that queue.

            * The Buffer.from() part converts the message into a Buffer object, which is the format that RabbitMQ expects for message data.

            * JSON.stringify(message) ensures that any type of object (e.g., JavaScript objects) is serialized into a JSON string before sending it to the queue.
*/
        console.log(`Message sent to queue: ${queueName}`);
    } catch (error) {
        console.error("Failed to publish message to queue", error);
    }
};
// * Why use RabbitMQ?
// -> Non-blocking: The user doesn't have to wait for the email to be sent. The API responds immediately.
// -> Scalability: We can send thousands of email by running multiple consumers (workers).
// -> Reliability: If the email service is down, we can requeue the message and try again.