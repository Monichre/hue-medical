module.exports = {
    client: {
        orgId: process.env.BCMS_ORG_ID || "YOUR_PROJECT_ORG_ID",
        instanceId: process.env.BCMS_INSTANCE_ID || "YOUR_PROJECT_INSTANCE_ID", 
        apiKey: {
            id: process.env.BCMS_API_KEY_ID || "API_KEY_ID",
            secret: process.env.BCMS_API_KEY_SECRET || "API_KEY_SECRET",
        },
    },
};