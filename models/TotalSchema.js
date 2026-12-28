const mongoose = require('mongoose');

const totalSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true
    },
    count: {
        type: Number,
        default: 0
    }
}, {
    collection: 'total',
    timestamps: true
});

function getTotalModel(connection) {
    if (!connection) {
        return mongoose.models.TotalCount || mongoose.model('TotalCount', totalSchema);
    }
    return connection.models.TotalCount || connection.model('TotalCount', totalSchema, 'total');
}

module.exports = {
    totalSchema,
    getTotalModel
};
