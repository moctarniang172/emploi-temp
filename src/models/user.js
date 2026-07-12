const mongoose = require("mongoose");
const ROLES = require("../utils/roles");

const users = new mongoose.Schema(
    {
        prenom: {
            type: String,
            required: true,
            trim: true
        },

        nom: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        motDePasse: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: Object.values(ROLES),
            default: ROLES.ETUDIANT
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

module.exports = mongoose.model("Users", users);