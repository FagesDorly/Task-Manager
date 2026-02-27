import { useState } from "react";
import { motion } from "framer-motion";

export default function TodoForm({ todo = null, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        description: todo?.description || "",
        date_ajout: todo?.date_ajout || new Date().toISOString().split('T')[0],
        date_execution: todo?.date_execution || "",
        status: todo?.status || "À faire"
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const todoData = {
            ...formData,
            date_execution: formData.date_execution || null
        };
        onSave(todoData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-4 border-2 border-indigo-200"
        >
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {todo ? "Modifier le Todo" : "Nouveau Todo"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <input
                        type="text"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date d'ajout
                    </label>
                    <input
                        type="date"
                        value={formData.date_ajout}
                        onChange={(e) => setFormData({ ...formData, date_ajout: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date d'exécution (optionnel)
                    </label>
                    <input
                        type="date"
                        value={formData.date_execution}
                        onChange={(e) => setFormData({ ...formData, date_execution: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Status
                    </label>
                    <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        required
                    >
                        <option value="À faire">À faire</option>
                        <option value="En cours">En cours</option>
                        <option value="Terminé">Terminé</option>
                    </select>
                </div>
                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200"
                    >
                        {todo ? "Modifier" : "Insérer"}
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors duration-200"
                    >
                        Annuler
                    </button>
                </div>
            </form>
        </motion.div>
    );
}

