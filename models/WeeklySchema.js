const mongoose = require('mongoose');

const weeklySchema = new mongoose.Schema({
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
    collection: 'haftalik'
});

function getWeeklyModel(connection) {
    if (!connection) {
        return mongoose.models.WeeklyCount || mongoose.model('WeeklyCount', weeklySchema);
    }
    return connection.models.WeeklyCount || connection.model('WeeklyCount', weeklySchema, 'haftalik');
}

module.exports = {
    weeklySchema,
    getWeeklyModel
};
