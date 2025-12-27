import React, { useState } from 'react';
import { HelpTicket, TicketStatus } from '../shared/types/helpTicket';

// Dummy data for demonstration
const initialTickets = [
    {
        id: 1,
        subject: 'Unable to access dashboard',
        description: 'Dashboard is not loading after login.',
        status: 'open',
        priority: 'high',
        category: 'Technical Issue',
        createdBy: 'Amit Patel',
        createdRole: 'exhibitor',
        assignedTo: '',
        assignedRole: '',
        comments: [],
        createdAt: '2025-12-21',
        updatedAt: '2025-12-21',
    },
    {
        id: 2,
        subject: 'Billing discrepancy',
        description: 'Charged twice for the same event.',
        status: 'open',
        priority: 'medium',
        category: 'Account/Billing',
        createdBy: 'Priya Singh',
        createdRole: 'visitor',
        assignedTo: 'Admin',
        assignedRole: 'admin',
        comments: [
            {
                id: 1,
                author: 'Ravi Admin',
                role: 'admin',
                message: 'We are looking into this issue.',
                createdAt: '2025-12-21 10:30',
            },
        ],
        createdAt: '2025-12-20',
        updatedAt: '2025-12-21',
    },
    {
        id: 3,
        subject: 'Event schedule update',
        description: 'Please update the event schedule for Hall 2.',
        status: 'resolved',
        priority: 'low',
        category: 'Event Information',
        createdBy: 'Organizer Team',
        createdRole: 'organizer',
        assignedTo: 'Superadmin',
        assignedRole: 'superadmin',
        comments: [
            {
                id: 1,
                author: 'Superadmin',
                role: 'superadmin',
                message: 'Schedule updated as requested.',
                createdAt: '2025-12-19 15:00',
            },
        ],
        createdAt: '2025-12-18',
        updatedAt: '2025-12-19',
    },
];

const OrganizerTicketDashboard = ({ currentOrganizer }) => {
    const [tickets, setTickets] = useState(initialTickets);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [statusUpdate, setStatusUpdate] = useState('open');
    const [reply, setReply] = useState('');

    const [activeTab, setActiveTab] = useState('create');

    // Clear selectedTicket when switching tabs
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSelectedTicket(null);
    };

    // Form state for creating a ticket
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [category, setCategory] = useState('Technical Issue');


    // Tickets assigned to this organizer (by admin)
    const receivedTickets = tickets.filter(t => t.assignedTo === currentOrganizer);
    // Tickets created by this organizer
    const createdTickets = tickets.filter(t => t.createdBy === currentOrganizer && t.createdRole === 'organizer');

    // Handle create ticket
    const handleCreateTicket = (e) => {
        e.preventDefault();
        if (!subject || !description) return;
        const newTicket = {
            id: Date.now(),
            subject,
            description,
            status: 'open',
            priority,
            category,
            createdBy: currentOrganizer,
            createdRole: 'organizer',
            assignedTo: '',
            assignedRole: '',
            comments: [],
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString(),
        };
        setTickets([newTicket, ...tickets]);
        setSubject('');
        setDescription('');
        setPriority('medium');
        setCategory('Technical Issue');
        // Do not switch tab after submission
    };

    // Filter tickets: created by organizer, assigned to organizer, or all
    const filteredTickets = tickets.filter(t => {
        if (activeTab === 'received') {
            return t.assignedTo === currentOrganizer;
        }
        return t.createdBy === currentOrganizer;
    });

    return (
        <div className="p-6 max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-orange-600 font-poppins">Organizer Help Tickets</h2>
            <div className="flex gap-4 mb-6">
                <button className={`px-4 py-2 rounded-t-lg font-semibold ${activeTab === 'create' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'}`} onClick={() => setActiveTab('create')}>Create a Help Ticket</button>
                <button className={`px-4 py-2 rounded-t-lg font-semibold ${activeTab === 'received' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'}`} onClick={() => setActiveTab('received')}>Received Tickets</button>
            </div>
            {activeTab === 'create' && (
                <>
                    <form onSubmit={handleCreateTicket} className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1 md:col-span-2">
                            <input
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-400 font-poppins"
                                type="text"
                                placeholder="Subject"
                                value={subject}
                                onChange={e => setSubject(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">Category</label>
                            <select
                                className="w-full border border-gray-300 rounded-lg p-2 font-poppins"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                            >
                                <option value="Technical Issue">Technical Issue</option>
                                <option value="Account/Billing">Account/Billing</option>
                                <option value="Event Information">Event Information</option>
                                <option value="Feedback">Feedback</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">Priority</label>
                            <select
                                className="w-full border border-gray-300 rounded-lg p-2 font-poppins"
                                value={priority}
                                onChange={e => setPriority(e.target.value)}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <textarea
                                className="w-full border border-gray-300 rounded-lg p-3 font-poppins min-h-[80px]"
                                placeholder="Describe your issue..."
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2 flex justify-end">
                            <button
                                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold font-poppins shadow"
                                type="submit"
                            >
                                Submit Ticket
                            </button>
                        </div>
                    </form>
                    {/* Table of tickets created by this organizer */}
                    <div className="overflow-x-auto mb-8">
                        <h3 className="text-lg font-semibold mb-2 text-orange-700">Your Submitted Tickets</h3>
                        <table className="min-w-full border rounded-lg overflow-hidden font-poppins">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left">Subject</th>
                                    <th className="px-4 py-2 text-left">Category</th>
                                    <th className="px-4 py-2 text-left">Priority</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                    <th className="px-4 py-2 text-left">Updated</th>
                                    <th className="px-4 py-2"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {createdTickets.length === 0 ? (
                                    <tr><td colSpan={6} className="text-center text-gray-400 py-6">No tickets found.</td></tr>
                                ) : createdTickets.map(ticket => (
                                    <tr key={ticket.id} className="border-b hover:bg-orange-50 transition">
                                        <td className="px-4 py-2 font-semibold text-orange-700 cursor-pointer" onClick={() => setSelectedTicket(ticket)}>{ticket.subject}</td>
                                        <td className="px-4 py-2">{ticket.category}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.priority === 'high' ? 'bg-red-100 text-red-700' : ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}</span>
                                        </td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.status === 'open' ? 'bg-green-200 text-green-800' : ticket.status === 'in_progress' ? 'bg-yellow-200 text-yellow-800' : ticket.status === 'resolved' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}`}>{ticket.status.replace('_', ' ')}</span>
                                        </td>
                                        <td className="px-4 py-2 text-xs text-gray-500">{ticket.updatedAt}</td>
                                        <td className="px-4 py-2">
                                            <button className="text-blue-600 hover:underline text-xs" onClick={() => setSelectedTicket(ticket)}>View</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
            {activeTab === 'received' && (
                <>
                    <div className="overflow-x-auto mb-8">
                        <table className="min-w-full border rounded-lg overflow-hidden font-poppins">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left">Subject</th>
                                    <th className="px-4 py-2 text-left">Category</th>
                                    <th className="px-4 py-2 text-left">Priority</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                    <th className="px-4 py-2 text-left">Assigned By</th>
                                    <th className="px-4 py-2 text-left">Updated</th>
                                    <th className="px-4 py-2"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {receivedTickets.length === 0 ? (
                                    <tr><td colSpan={7} className="text-center text-gray-400 py-6">No tickets found.</td></tr>
                                ) : receivedTickets.map(ticket => (
                                    <tr key={ticket.id} className="border-b hover:bg-orange-50 transition">
                                        <td className="px-4 py-2 font-semibold text-orange-700 cursor-pointer" onClick={() => setSelectedTicket(ticket)}>{ticket.subject}</td>
                                        <td className="px-4 py-2">{ticket.category}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.priority === 'high' ? 'bg-red-100 text-red-700' : ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}</span>
                                        </td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.status === 'open' ? 'bg-green-200 text-green-800' : ticket.status === 'in_progress' ? 'bg-yellow-200 text-yellow-800' : ticket.status === 'resolved' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}`}>{ticket.status.replace('_', ' ')}</span>
                                        </td>
                                        <td className="px-4 py-2">{ticket.assignedTo ? ticket.assignedTo : <span className="text-xs text-gray-400">-</span>}</td>
                                        <td className="px-4 py-2 text-xs text-gray-500">{ticket.updatedAt}</td>
                                        <td className="px-4 py-2">
                                            <button className="text-blue-600 hover:underline text-xs" onClick={() => setSelectedTicket(ticket)}>View</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Ticket Detail Modal */}
                    {selectedTicket && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl relative border border-orange-100">
                                <button className="absolute top-2 right-2 text-gray-400 hover:text-orange-500 text-xl" onClick={() => setSelectedTicket(null)}>&times;</button>
                                <h4 className="text-2xl font-bold mb-2 text-orange-600">{selectedTicket.subject}</h4>
                                <div className="mb-2 text-sm text-gray-500">{selectedTicket.createdAt}</div>
                                <div className="mb-2"><span className="font-semibold">Category:</span> {selectedTicket.category}</div>
                                <div className="mb-2"><span className="font-semibold">Priority:</span> <span className={`px-2 py-1 rounded text-xs font-bold ${selectedTicket.priority === 'high' ? 'bg-red-100 text-red-700' : selectedTicket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{selectedTicket.priority.charAt(0).toUpperCase() + selectedTicket.priority.slice(1)}</span></div>
                                <div className="mb-2"><span className="font-semibold">Status:</span> <span className={`px-2 py-1 rounded text-xs font-bold ${selectedTicket.status === 'open' ? 'bg-green-200 text-green-800' : selectedTicket.status === 'in_progress' ? 'bg-yellow-200 text-yellow-800' : selectedTicket.status === 'resolved' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}`}>{selectedTicket.status.replace('_', ' ')}</span></div>
                                <div className="mb-2"><span className="font-semibold">Assigned To:</span> {selectedTicket.assignedTo ? `${selectedTicket.assignedTo} (${selectedTicket.assignedRole})` : <span className="text-xs text-gray-400">Unassigned</span>}</div>
                                <div className="mb-4"><span className="font-semibold">Description:</span> <div className="mt-1 whitespace-pre-line">{selectedTicket.description}</div></div>
                                {/* Status Update UI (if assigned to this organizer) */}
                                {selectedTicket.assignedTo === currentOrganizer && (
                                    <div className="mb-3 flex gap-2 items-center">
                                        <label className="font-semibold">Update Status:</label>
                                        <select className="border rounded px-2 py-1" value={statusUpdate} onChange={e => setStatusUpdate(e.target.value)}>
                                            <option value="open">Open</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="in_progress">In Progress</option>
                                            <option value="rejected">Rejected</option>
                                            <option value="resolved">Resolved</option>
                                            <option value="closed">Closed</option>
                                        </select>
                                        <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => {
                                            setTickets(tickets.map(t => t.id === selectedTicket.id ? { ...t, status: statusUpdate, updatedAt: new Date().toLocaleString() } : t));
                                            setSelectedTicket({ ...selectedTicket, status: statusUpdate, updatedAt: new Date().toLocaleString() });
                                        }}>Update</button>
                                    </div>
                                )}
                                {/* Comments/Replies UI */}
                                <div className="mb-3">
                                    <div className="font-semibold mb-1">Comments/Replies:</div>
                                    <div className="max-h-40 overflow-y-auto border rounded p-2 bg-gray-50 mb-2">
                                        {selectedTicket.comments.length === 0 ? <div className="text-gray-400 text-sm">No comments yet.</div> :
                                            selectedTicket.comments.map(c => (
                                                <div key={c.id} className="mb-2">
                                                    <div className="text-xs text-gray-500">{c.author} ({c.role}) - {c.createdAt}</div>
                                                    <div className="bg-white border rounded p-2 text-sm">{c.message}</div>
                                                </div>
                                            ))}
                                    </div>
                                    <textarea className="w-full border rounded p-2 mb-2" rows={2} placeholder="Write a reply..." value={reply} onChange={e => setReply(e.target.value)} />
                                    <button className="bg-orange-500 text-white px-4 py-1 rounded" onClick={() => {
                                        if (!reply) return;
                                        const newComment = { id: Date.now(), author: currentOrganizer, role: 'organizer', message: reply, createdAt: new Date().toLocaleString() };
                                        setTickets(tickets.map(t => t.id === selectedTicket.id ? { ...t, comments: [...t.comments, newComment], updatedAt: new Date().toLocaleString() } : t));
                                        setSelectedTicket({ ...selectedTicket, comments: [...selectedTicket.comments, newComment], updatedAt: new Date().toLocaleString() });
                                        setReply('');
                                    }}>Reply</button>
                                </div>
                                <div className="flex justify-end mt-4">
                                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold font-poppins" onClick={() => setSelectedTicket(null)}>Close</button>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default OrganizerTicketDashboard;
