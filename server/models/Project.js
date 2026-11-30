const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: [true,'Project title is required'],
            trim:true,
            minlength: [3,"Project title must contain at least 3 characters"],
            maxlength:[100, "Project title shouldn't be more than 100 characters"]
        },
        description:{
            type:String,
            trim:true,
            maxlength:[500,"Project description should be at max 500 characters long"],
            default:''
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true
        },
        status: {
            type: String,
            enum:{
                values:['active','archived'],
                message:'Status must be either active or archived'
            },
            default: 'active'
        }
    },
    {
        timestamps: true
    }
);

projectSchema.index({owner: 1, status: 1});
projectSchema.index({owner:1,title:1});

const Project = mongoose.model('Project',projectSchema);

module.exports = Project;