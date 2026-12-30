import mongoose from 'mongoose';

const WEB_ADDRESS = /^(https?:\/\/\S+)?$/i;

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            trim: true,
            required: true,
            index: true,
        },
        description: {
            type: String,
            trim: true,
            required: true,
        },
        repositoryUrl: {
            type: String,
            required: true,
            match: WEB_ADDRESS,
        },
        // Both become the href of a button on the public page, so only web addresses: a `data:` or `javascript:` one
        // was stored as given.
        livedemo: {
            type: String,
            match: WEB_ADDRESS,
        },
        technologies: [
            {
                type: mongoose.SchemaTypes.ObjectId,
                ref: 'Technology',
            },
        ],
        // The same record in the other language, keyed by locale: { de: { description } }.
        // The fields above hold the language the record was written in.
        translations: {
            type: mongoose.Schema.Types.Mixed,
        },
    },
    {
        optimisticConcurrency: true,
        timestamps: true,
    },
);

const ProjectModel = mongoose.model('Project', projectSchema);

export { ProjectModel };
