import { motion } from "framer-motion";

export default function TodoItem({ todo, index, onEdit, onDelete }) {
    const itemVariants = {
        hidden: { 
            opacity: 0, 
            y: 20,
            scale: 0.95
        },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        },
        hover: {
            scale: 1.02,
            y: -4,
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 17
            }
        },
        tap: {
            scale: 0.98
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case "Terminé":
                return "bg-green-500";
            case "En cours":
                return "bg-yellow-500";
            default:
                return "bg-gray-500";
        }
    };

    return (
        <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            whileTap="tap"
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border-l-4 border-indigo-500 flex-shrink-0 w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)] xl:w-[calc(25%-0.75rem)]"
        >
            <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(todo.status)}`}>
                            {todo.status}
                        </span>
                    </div>
                    <motion.h3 
                        className="text-xl font-bold text-gray-800 mb-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        {todo.description}
                    </motion.h3>
                </div>
            </div>
            
            <div className="space-y-2 mb-4">
                <motion.div 
                    className="text-sm text-gray-600"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span className="font-medium">Date d'ajout:</span> {todo.date_ajout}
                </motion.div>
                {todo.date_execution && (
                    <motion.div 
                        className="text-sm text-gray-600"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <span className="font-medium">Date d'exécution:</span> {todo.date_execution}
                    </motion.div>
                )}
            </div>

            <div className="flex gap-2 pt-2 border-t border-gray-200">
                <button
                    onClick={() => onEdit(index)}
                    className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200 text-sm"
                >
                    Modifier
                </button>
                <button
                    onClick={() => onDelete(index)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors duration-200 text-sm"
                >
                    Delete
                </button>
            </div>
        </motion.div>
    );
}