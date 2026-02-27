import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

const API_URL = import.meta.env.VITE_API_URL;

export default function Todos() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editingIndex, setEditingIndex] = useState(null);

    const fetchTodos = () => {
        fetch(`${API_URL}/todos`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Erreur lors de la récupération des todos');
                }
                return res.json();
            })
            .then(data => {
                setTodos(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    // Animation pour le conteneur principal
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    // Animation pour l'état de chargement
    if (loading) {
        return (
            <section className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl shadow-lg p-8 text-center"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4"
                        />
                        <p className="text-gray-600 text-lg font-medium">Chargement...</p>
                    </motion.div>
                </div>
            </section>
        );
    }

    // Animation pour l'état d'erreur
    if (error) {
        return (
            <section className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl shadow-lg p-8 text-center"
                    >
                        <div className="text-red-500 text-4xl mb-4">⚠️</div>
                        <p className="text-red-600 text-lg font-semibold">Erreur: {error}</p>
                    </motion.div>
                </div>
            </section>
        );
    }

    const handleAdd = () => {
        setEditingIndex(null);
        setShowForm(true);
    };

    const handleEdit = (index) => {
        setEditingIndex(index);
        setShowForm(true);
    };

    const handleDelete = async (index) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer ce todo ?")) {
            try {
                const response = await fetch(`${API_URL}/todos/${index}`, {
                    method: "DELETE"
                });
                if (response.ok) {
                    fetchTodos();
                } else {
                    throw new Error('Erreur lors de la suppression');
                }
            } catch (err) {
                setError(err.message);
            }
        }
    };

    const handleSave = async (todoData) => {
        try {
            const url = editingIndex !== null 
                ? `${API_URL}/todos/${editingIndex}`
                : `${API_URL}/todos`;
            
            const method = editingIndex !== null ? "PUT" : "POST";
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(todoData)
            });

            if (response.ok) {
                fetchTodos();
                setShowForm(false);
                setEditingIndex(null);
            } else {
                throw new Error('Erreur lors de la sauvegarde');
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingIndex(null);
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">
                                Mes Todos
                            </h1>
                            <p className="text-gray-600">
                                {todos.length} {todos.length === 1 ? 'todo' : 'todos'}
                            </p>
                        </div>
                        {!showForm && (
                            <button
                                onClick={handleAdd}
                                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                            >
                                + Insérer
                            </button>
                        )}
                    </div>
                </motion.div>

                <AnimatePresence mode="popLayout">
                    {showForm && (
                        <TodoForm
                            todo={editingIndex !== null ? todos[editingIndex] : null}
                            onSave={handleSave}
                            onCancel={handleCancel}
                        />
                    )}
                </AnimatePresence>

                <AnimatePresence mode="popLayout">
                    {todos.length === 0 ? (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-white rounded-2xl shadow-lg p-12 text-center"
                        >
                            <div className="text-6xl mb-4">📝</div>
                            <p className="text-gray-600 text-xl font-medium">
                                Aucun todo pour le moment
                            </p>
                            <p className="text-gray-400 mt-2">
                                Ajoutez votre premier todo pour commencer !
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="flex flex-wrap gap-4"
                        >
                            {todos.map((todo, index) => (
                                <TodoItem 
                                    key={index}
                                    todo={todo}
                                    index={index}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}