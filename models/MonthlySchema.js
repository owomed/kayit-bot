const mongoose = require('mongoose');

const monthlySchema = new mongoose.Schema({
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
    collection: 'aylik'
});

function getMonthlyModel(connection) {
    if (!connection) {
        return mongoose.models.MonthlyCount || mongoose.model('MonthlyCount', monthlySchema);
    }
    return connection.models.MonthlyCount || connection.model('MonthlyCount', monthlySchema, 'aylik');
}

module.exports = {
    monthlySchema,
    getMonthlyModel
};
