import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectCard = ({ title, description, technologies, githubUrl }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group relative bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                    {title}
                </h3>
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-900 transition-colors p-1"
                >
                    <Github size={20} />
                </a>
            </div>

            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
                {technologies.split(', ').map((tech) => (
                    <span key={tech} className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 group-hover:bg-teal-50 group-hover:text-teal-700 transition-colors">
                        {tech}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};

export default ProjectCard;
