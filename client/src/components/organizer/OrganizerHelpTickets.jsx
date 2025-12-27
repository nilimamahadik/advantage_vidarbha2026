
import React from 'react';
import OrganizerTicketDashboard from './OrganizerTicketDashboard';
import { useAuth } from '@/context/AuthContext';

const OrganizerHelpTickets = () => {
    const { user } = useAuth();
    // Fallback to a demo name if user is not loaded
    const organizerName = user?.name || 'Organizer';
    return <OrganizerTicketDashboard currentOrganizer={organizerName} />;
};

export default OrganizerHelpTickets;
