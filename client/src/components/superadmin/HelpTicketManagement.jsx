import React, { useState } from 'react';
// import { HelpTicket, TicketStatus, TicketPriority } from '../shared/types/helpTicket';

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
        status: 'in_progress',
        priority: 'medium',
        category: 'Account/Billing',
        createdBy: 'Priya Singh',
        createdRole: 'visitor',
        assignedTo: 'Ravi Admin',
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

const HelpTicketManagement = () => {
    const [tickets, setTickets] = useState(initialTickets);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [filter, setFilter] = useState('all');
    const [assignTo, setAssignTo] = useState('');
    const [assignRole, setAssignRole] = useState('');
    const [statusUpdate, setStatusUpdate] = useState('open');
    const [reply, setReply] = useState('');

    // Filtering logic
    const filteredTickets = filter === 'all' ? tickets : tickets.filter(t => t.status === filter);

    return (
        <div className="p-6 max-w-6xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-orange-600 font-poppins">Help Ticket Management</h2>
            <div className="mb-4 flex flex-wrap gap-2 items-center">
                <label className="font-semibold">Filter by status:</label>
                <select
                    className="border rounded px-2 py-1"
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                </select>
            </div>
            <div className="overflow-x-auto mb-8">
                <table className="min-w-full border rounded-lg overflow-hidden font-poppins">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-2 text-left">Subject</th>
                            <th className="px-4 py-2 text-left">Category</th>
                            <th className="px-4 py-2 text-left">Priority</th>
                            <th className="px-4 py-2 text-left">Status</th>
                            <th className="px-4 py-2 text-left">Assigned To</th>
                            <th className="px-4 py-2 text-left">Created By</th>
                            <th className="px-4 py-2 text-left">Updated</th>
                            <th className="px-4 py-2"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTickets.length === 0 ? (
                            <tr><td colSpan={8} className="text-center text-gray-400 py-6">No tickets found.</td></tr>
                        ) : filteredTickets.map(ticket => (
                            <tr key={ticket.id} className="border-b hover:bg-orange-50 transition">
                                <td className="px-4 py-2 font-semibold text-orange-700 cursor-pointer" onClick={() => setSelectedTicket(ticket)}>{ticket.subject}</td>
                                <td className="px-4 py-2">{ticket.category}</td>
                                <td className="px-4 py-2">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.priority === 'high' ? 'bg-red-100 text-red-700' : ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}</span>
                                </td>
                                <td className="px-4 py-2">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.status === 'open' ? 'bg-green-200 text-green-800' : ticket.status === 'in_progress' ? 'bg-yellow-200 text-yellow-800' : ticket.status === 'resolved' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'}`}>{ticket.status.replace('_', ' ')}</span>
                                </td>
                                <td className="px-4 py-2">{ticket.assignedTo ? `${ticket.assignedTo} (${ticket.assignedRole})` : <span className="text-xs text-gray-400">Unassigned</span>}</td>
                                <td className="px-4 py-2">{ticket.createdBy} ({ticket.createdRole})</td>
                                <td className="px-4 py-2 text-xs text-gray-500">{ticket.updatedAt}</td>
                                <td className="px-4 py-2">
                                    <button className="text-blue-600 hover:underline text-xs" onClick={() => setSelectedTicket(ticket)}>View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Ticket Detail Modal (to be implemented) */}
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

                        {/* Assignment UI */}
                        <div className="mb-3 flex gap-2 items-center">
                            <label className="font-semibold">Assign to:</label>
                            <input className="border rounded px-2 py-1" placeholder="Name or Email" value={assignTo} onChange={e => setAssignTo(e.target.value)} />
                            <select className="border rounded px-2 py-1" value={assignRole} onChange={e => setAssignRole(e.target.value)}>
                                <option value="">Select Role</option>
                                <option value="admin">Admin</option>
                                <option value="organizer">Organizer</option>
                            </select>
                            <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={() => {
                                if (!assignTo || !assignRole) return;
                                setTickets(tickets.map(t => t.id === selectedTicket.id ? { ...t, assignedTo: assignTo, assignedRole: assignRole, updatedAt: new Date().toLocaleString() } : t));
                                setSelectedTicket({ ...selectedTicket, assignedTo: assignTo, assignedRole: assignRole, updatedAt: new Date().toLocaleString() });
                                setAssignTo(''); setAssignRole('');
                            }}>Assign</button>
                        </div>
                        {/* Status Update UI */}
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
                                const newComment = { id: Date.now(), author: 'Superadmin', role: 'superadmin', message: reply, createdAt: new Date().toLocaleString() };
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
        </div>
    );
};

export default HelpTicketManagement;
