const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    phone: { type: Number },

    picture: {
        type: String,
        default:'https://rapidapi.com/hub/_next/image?url=https%3A%2F%2Frapidapi-prod-apis.s3.amazonaws.com%2Fb42aa17d-8ae0-4a28-b29f-587af5454390.png&w=3840&q=75'
    },

    postsList: [{
        postID: { type: mongoose.Schema.Types.ObjectId, ref: 'posts' }
    }],

    invitations: [{
        userID: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
        status: { type: String, enum: ['pending','accepted','rejected'], default:'pending' }
    }],

    conversations: [{
        conversationID: { type: mongoose.Schema.Types.ObjectId, ref: 'conversations' }
    }]
});

module.exports = mongoose.model('users', userSchema);
