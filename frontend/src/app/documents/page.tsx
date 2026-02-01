'use client';

import React, { useState, useEffect } from 'react';
import {
    FileText,
    Download,
    Upload,
    Plus,
    Search,
    Filter,
    Trash2,
    X,
    Eye,
    Loader2,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import api, { Document } from '@/lib/api';

export default function DocumentsPage() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [currentUser, setCurrentUser] = useState<any>(null);

    // Form states
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Policy');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState<File | null>(null);

    const categories = ['All', 'Policy', 'Benefits', 'Compliance', 'General', 'Legal'];

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [docsRes, userRes] = await Promise.all([
                api.documents.list(),
                api.auth.getMe()
            ]);

            if (docsRes.data) setDocuments(docsRes.data);
            if (userRes.data) setCurrentUser(userRes.data);
        } catch (error) {
            console.error('Error fetching documents:', error);
        } finally {
            setLoading(false);
        }
    };

    const isHrEmployee = currentUser?.department?.toLowerCase() === 'hr' || currentUser?.role === 'admin' || currentUser?.role === 'manager';
    const isManager = currentUser?.role === 'manager' || currentUser?.role === 'admin';

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !title) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', title);
        formData.append('category', category);
        if (description) formData.append('description', description);

        try {
            const res = await api.documents.upload(formData);
            if (res.data) {
                setDocuments([res.data, ...documents]);
                setShowUploadModal(false);
                // Reset form
                setTitle('');
                setCategory('Policy');
                setDescription('');
                setFile(null);
            }
        } catch (error) {
            console.error('Upload failed:', error);
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this document?')) return;

        try {
            const res = await api.documents.delete(id);
            if (!res.error) {
                setDocuments(documents.filter(d => d.id !== id));
            }
        } catch (error) {
            console.error('Delete failed:', error);
        }
    };

    const filteredDocuments = documents.filter(doc => {
        const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const getCategoryColor = (cat: string) => {
        switch (cat) {
            case 'Policy': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'Compliance': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'Benefits': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Documents & Policies</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Access company resources, policies and compliance documents.</p>
                </div>
                {isHrEmployee && (
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
                    >
                        <Plus className="w-5 h-5" />
                        <span className="font-semibold">Upload New</span>
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search documents..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border-none rounded-lg focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                </div>
                <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === cat
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400'
                                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Document List */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
                {loading ? (
                    <div className="p-20 flex flex-col items-center justify-center space-y-4">
                        <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
                        <p className="text-gray-500">Loading documents...</p>
                    </div>
                ) : filteredDocuments.length > 0 ? (
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Document Name</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Size</th>
                                <th className="px-6 py-4">Upload Date</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredDocuments.map((doc) => (
                                <tr key={doc.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer" onClick={() => { setSelectedDoc(doc); setShowPreviewModal(true); }}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-4">
                                            <div className="p-2.5 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-400 group-hover:text-emerald-500 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/30 transition-all">
                                                <FileText className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <span className="block font-semibold text-gray-900 dark:text-white capitalize">{doc.title}</span>
                                                {doc.description && <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs block">{doc.description}</span>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${getCategoryColor(doc.category)}`}>
                                            {doc.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{doc.file_size}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                        {new Date(doc.uploaded_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button
                                                title="Preview"
                                                onClick={(e) => { e.stopPropagation(); setSelectedDoc(doc); setShowPreviewModal(true); }}
                                                className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg"
                                            >
                                                <Eye className="w-5 h-5" />
                                            </button>
                                            <a
                                                href={`${API_BASE_URL}${doc.file_url}`}
                                                download
                                                title="Download"
                                                onClick={(e) => e.stopPropagation()}
                                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                            >
                                                <Download className="w-5 h-5" />
                                            </a>
                                            {isManager && (
                                                <button
                                                    title="Delete"
                                                    onClick={(e) => handleDelete(doc.id, e)}
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="p-20 flex flex-col items-center justify-center space-y-4">
                        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-full">
                            <FileText className="w-12 h-12 text-gray-300" />
                        </div>
                        <div className="text-center">
                            <p className="text-gray-900 dark:text-white font-medium">No documents found</p>
                            <p className="text-sm text-gray-500">Try adjusting your search or category filters.</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Upload Document</h2>
                            <button onClick={() => setShowUploadModal(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleUpload} className="p-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Document Title</label>
                                <input
                                    required
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Health Insurance Policy 2026"
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Category</label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none cursor-pointer"
                                    >
                                        {categories.filter(c => c !== 'All').map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">File (PDF only)</label>
                                    <div className="relative">
                                        <input
                                            required
                                            type="file"
                                            accept=".pdf"
                                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                                            className="hidden"
                                            id="file-upload"
                                        />
                                        <label htmlFor="file-upload" className="flex items-center justify-center space-x-2 w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all">
                                            <Upload className="w-4 h-4 text-gray-400" />
                                            <span className="text-xs text-gray-500 font-medium truncate">
                                                {file ? file.name : 'Choose File'}
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Description (Optional)</label>
                                <textarea
                                    rows={3}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Add some context about this document..."
                                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg outline-none resize-none focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={uploading || !file || !title}
                                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all mt-4 flex items-center justify-center space-x-2"
                            >
                                {uploading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Uploading...</span>
                                    </>
                                ) : (
                                    <span>Upload Document</span>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Preview Modal (Side Sheet) */}
            {showPreviewModal && selectedDoc && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="w-full max-w-4xl bg-white dark:bg-gray-900 h-full shadow-2xl animate-in slide-in-from-right duration-500 overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 sticky top-0 z-10">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg text-emerald-600">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white capitalize">{selectedDoc.title}</h3>
                                    <p className="text-sm text-gray-500">{selectedDoc.category} &bull; {selectedDoc.file_size}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <a
                                    href={`${API_BASE_URL}${selectedDoc.file_url}`}
                                    download
                                    className="p-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-emerald-600 hover:text-white rounded-full transition-all"
                                    title="Download"
                                >
                                    <Download className="w-5 h-5" />
                                </a>
                                <button
                                    onClick={() => setShowPreviewModal(false)}
                                    className="p-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-red-500 hover:text-white rounded-full transition-all"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 bg-gray-100 dark:bg-black/20 p-4 overflow-hidden">
                            <iframe
                                src={`${API_BASE_URL}${selectedDoc.file_url}#toolbar=0`}
                                className="w-full h-full rounded-xl shadow-inner border border-gray-200 dark:border-gray-800"
                                title={selectedDoc.title}
                            />
                        </div>
                        <div className="p-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                            <div className="flex justify-between items-start">
                                <div className="space-y-2">
                                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Description</h4>
                                    <p className="text-gray-700 dark:text-gray-300">
                                        {selectedDoc.description || 'No description provided for this document.'}
                                    </p>
                                </div>
                                <div className="text-right text-xs text-gray-400">
                                    <p>Uploaded by {selectedDoc.uploaded_by}</p>
                                    <p>{new Date(selectedDoc.uploaded_at).toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
