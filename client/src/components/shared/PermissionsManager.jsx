import React, { useState } from 'react';
import { UserPermissions, UserRole } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
    LayoutDashboard,
    Calendar,
    Users,
    Building2,
    Store,
    DollarSign,
    FileText,
    BarChart3,
    Settings,
    Monitor,
    Shield,
    Mail,
    UserCog
} from 'lucide-react';


const defaultPermissions = {
    screens: {
        // Dashboard & Analytics
        dashboard: false,
        analytics: false,
        reports: false,

        // User Management
        userManagement: false,
        roleManagement: false,
        permissionManagement: false,

        // Event Management
        eventManagement: false,
        eventBuilder: false,
        eventCalendar: false,

        // Exhibitor Management
        exhibitorManagement: false,
        exhibitorApprovals: false,
        boothManagement: false,
        floorPlanManager: false,

        // Visitor Management
        visitorManagement: false,
        visitorRegistration: false,
        badgePrinting: false,
        visitorReports: false,

        // Speaker & Content
        speakerManagement: false,
        sessionManagement: false,
        contentManagement: false,

        // Sponsor & Vendor
        sponsorManagement: false,
        vendorManagement: false,
        packageManagement: false,

        // Financial
        financialReports: false,
        paymentProcessing: false,
        invoiceManagement: false,

        // Communication
        emailCampaigns: false,
        notifications: false,
        feedbackSurveys: false,

        // Settings & Configuration
        systemSettings: false,
        organizationSettings: false,
        apiSettings: false,
    },
    dashboard: { view: true, analytics: false },
    events: { view: true, create: false, edit: false, delete: false, publish: false },
    users: { view: false, create: false, edit: false, delete: false, manageRoles: false },
    exhibitors: { view: true, approve: false, edit: false, delete: false },
    booths: { view: true, create: false, edit: false, delete: false, assign: false },
    financial: { viewReports: false, processPayments: false, issueRefunds: false, viewTransactions: false },
    content: { view: true, create: false, edit: false, delete: false, publish: false },
    reports: { view: false, export: false, schedule: false },
    settings: { view: false, edit: false },
};

export const getDefaultPermissions = () => JSON.parse(JSON.stringify(defaultPermissions));

const PermissionsManager = ({
    permissions,
    onChange,
    readonly = false,
    userRole
}) => {
    const updatePermission = (
        category,
        permission,
        value
    ) => {
        if (readonly) return;

        const updated = {
            ...permissions,
            [category]: {
                ...permissions[category],
                [permission]: value,
            },
        };
        onChange(updated);
    };

    const toggleAllInCategory = (category, enable) => {
        if (readonly) return;

        const categoryPerms = permissions[category];
        const updated = Object.keys(categoryPerms).reduce((acc, key) => {
            acc[key] = enable;
            return acc;
        }, {});

        onChange({
            ...permissions,
            [category]: updated,
        });
    };

    // Screen/Module Permissions grouped by function
    const screenSections = [
        {
            title: 'Dashboard & Analytics',
            icon: LayoutDashboard,
            description: 'Main dashboard and reporting screens',
            screens: [
                { key: 'dashboard', label: 'Main Dashboard', description: 'Access to primary dashboard' },
                { key: 'analytics', label: 'Analytics Dashboard', description: 'View detailed analytics and insights' },
                { key: 'reports', label: 'Reports Section', description: 'Generate and view reports' },
            ],
        },
        {
            title: 'User & Role Management',
            icon: UserCog,
            description: 'Manage platform users and their permissions',
            screens: [
                { key: 'userManagement', label: 'User Management', description: 'Add, edit, and manage users' },
                { key: 'roleManagement', label: 'Role Management', description: 'Define and manage user roles' },
                { key: 'permissionManagement', label: 'Permission Management', description: 'Configure user permissions' },
            ],
        },
        {
            title: 'Event Management',
            icon: Calendar,
            description: 'Create and manage events',
            screens: [
                { key: 'eventManagement', label: 'Event Management', description: 'View and manage all events' },
                { key: 'eventBuilder', label: 'Event Builder', description: 'Create and configure new events' },
                { key: 'eventCalendar', label: 'Event Calendar', description: 'View event schedules and timelines' },
            ],
        },
        {
            title: 'Exhibitor Management',
            icon: Building2,
            description: 'Manage exhibitors and booth allocations',
            screens: [
                { key: 'exhibitorManagement', label: 'Exhibitor Management', description: 'Manage exhibitor registrations' },
                { key: 'exhibitorApprovals', label: 'Exhibitor Approvals', description: 'Approve/reject exhibitor applications' },
                { key: 'boothManagement', label: 'Booth Management', description: 'Manage booth assignments and details' },
                { key: 'floorPlanManager', label: 'Floor Plan Manager', description: 'Design and manage floor layouts' },
            ],
        },
        {
            title: 'Visitor Management',
            icon: Users,
            description: 'Handle visitor registrations and tracking',
            screens: [
                { key: 'visitorManagement', label: 'Visitor Management', description: 'Manage visitor data and registrations' },
                { key: 'visitorRegistration', label: 'Visitor Registration', description: 'Process visitor registrations' },
                { key: 'badgePrinting', label: 'Badge Printing', description: 'Generate and print visitor badges' },
                { key: 'visitorReports', label: 'Visitor Reports', description: 'View visitor analytics and reports' },
            ],
        },
        {
            title: 'Content & Sessions',
            icon: FileText,
            description: 'Manage speakers, sessions, and content',
            screens: [
                { key: 'speakerManagement', label: 'Speaker Management', description: 'Manage speakers and profiles' },
                { key: 'sessionManagement', label: 'Session Management', description: 'Schedule and manage sessions' },
                { key: 'contentManagement', label: 'Content Management', description: 'Manage website and event content' },
            ],
        },
        {
            title: 'Sponsors & Vendors',
            icon: Store,
            description: 'Manage sponsorships and vendor services',
            screens: [
                { key: 'sponsorManagement', label: 'Sponsor Management', description: 'Manage sponsors and packages' },
                { key: 'vendorManagement', label: 'Vendor Management', description: 'Manage vendor registrations and services' },
                { key: 'packageManagement', label: 'Package Management', description: 'Create and manage sponsorship packages' },
            ],
        },
        {
            title: 'Financial Management',
            icon: DollarSign,
            description: 'Handle payments and financial operations',
            screens: [
                { key: 'financialReports', label: 'Financial Reports', description: 'View financial summaries and reports' },
                { key: 'paymentProcessing', label: 'Payment Processing', description: 'Process and manage payments' },
                { key: 'invoiceManagement', label: 'Invoice Management', description: 'Create and manage invoices' },
            ],
        },
        {
            title: 'Communication',
            icon: Mail,
            description: 'Email campaigns and notifications',
            screens: [
                { key: 'emailCampaigns', label: 'Email Campaigns', description: 'Create and send email campaigns' },
                { key: 'notifications', label: 'Notifications', description: 'Send push notifications and alerts' },
                { key: 'feedbackSurveys', label: 'Feedback & Surveys', description: 'Create and manage surveys' },
            ],
        },
        {
            title: 'System Settings',
            icon: Settings,
            description: 'Platform configuration and settings',
            screens: [
                { key: 'systemSettings', label: 'System Settings', description: 'Configure system-wide settings' },
                { key: 'organizationSettings', label: 'Organization Settings', description: 'Manage organization profile and settings' },
                { key: 'apiSettings', label: 'API Settings', description: 'Configure API keys and integrations' },
            ],
        },
    ];

    // Operation Permissions
    const permissionSections = [
        {
            key: 'dashboard',
            title: 'Dashboard Operations',
            icon: LayoutDashboard,
            description: 'Dashboard access and analytics',
            permissions: [
                { key: 'view', label: 'View Dashboard' },
                { key: 'analytics', label: 'View Analytics' },
            ],
        },
        {
            key: 'events',
            title: 'Event Operations',
            icon: Calendar,
            description: 'Manage events and schedules',
            permissions: [
                { key: 'view', label: 'View Events' },
                { key: 'create', label: 'Create Events' },
                { key: 'edit', label: 'Edit Events' },
                { key: 'delete', label: 'Delete Events' },
                { key: 'publish', label: 'Publish Events' },
            ],
        },
        {
            key: 'users',
            title: 'User Operations',
            icon: Users,
            description: 'Manage users and their roles',
            permissions: [
                { key: 'view', label: 'View Users' },
                { key: 'create', label: 'Create Users' },
                { key: 'edit', label: 'Edit Users' },
                { key: 'delete', label: 'Delete Users' },
                { key: 'manageRoles', label: 'Manage User Roles' },
            ],
        },
        {
            key: 'exhibitors',
            title: 'Exhibitor Operations',
            icon: Building2,
            description: 'Manage exhibitors and applications',
            permissions: [
                { key: 'view', label: 'View Exhibitors' },
                { key: 'approve', label: 'Approve Applications' },
                { key: 'edit', label: 'Edit Exhibitor Details' },
                { key: 'delete', label: 'Remove Exhibitors' },
            ],
        },
        {
            key: 'booths',
            title: 'Booth Operations',
            icon: Store,
            description: 'Manage booth allocation and setup',
            permissions: [
                { key: 'view', label: 'View Booths' },
                { key: 'create', label: 'Create Booths' },
                { key: 'edit', label: 'Edit Booths' },
                { key: 'delete', label: 'Delete Booths' },
                { key: 'assign', label: 'Assign Booths' },
            ],
        },
        {
            key: 'financial',
            title: 'Financial Operations',
            icon: DollarSign,
            description: 'Handle payments and financial reports',
            permissions: [
                { key: 'viewReports', label: 'View Financial Reports' },
                { key: 'processPayments', label: 'Process Payments' },
                { key: 'issueRefunds', label: 'Issue Refunds' },
                { key: 'viewTransactions', label: 'View All Transactions' },
            ],
        },
        {
            key: 'content',
            title: 'Content Operations',
            icon: FileText,
            description: 'Manage website content and pages',
            permissions: [
                { key: 'view', label: 'View Content' },
                { key: 'create', label: 'Create Content' },
                { key: 'edit', label: 'Edit Content' },
                { key: 'delete', label: 'Delete Content' },
                { key: 'publish', label: 'Publish Content' },
            ],
        },
        {
            key: 'reports',
            title: 'Reports Operations',
            icon: BarChart3,
            description: 'Generate and export reports',
            permissions: [
                { key: 'view', label: 'View Reports' },
                { key: 'export', label: 'Export Reports' },
                { key: 'schedule', label: 'Schedule Reports' },
            ],
        },
        {
            key: 'settings',
            title: 'Settings Operations',
            icon: Settings,
            description: 'System settings and configuration',
            permissions: [
                { key: 'view', label: 'View Settings' },
                { key: 'edit', label: 'Edit Settings' },
            ],
        },
    ];

    return (
        <div className="space-y-4">
            <Tabs defaultValue="screens" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="screens" className="flex items-center gap-2">
                        <Monitor className="h-4 w-4" />
                        Screen Access
                    </TabsTrigger>
                    <TabsTrigger value="operations" className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Operation Permissions
                    </TabsTrigger>
                </TabsList>

                {/* Screen Access Tab */}
                <TabsContent value="screens" className="space-y-4 mt-4">
                    <div className="text-sm text-muted-foreground mb-4">
                        {readonly ? 'Viewing screen access permissions' : 'Configure which screens/modules this user can access'}
                    </div>

                    {screenSections.map((section) => {
                        const Icon = section.icon;
                        const screenPerms = permissions.screens;
                        const sectionScreens = section.screens.map(s => s.key);
                        const allEnabled = sectionScreens.every((key) => screenPerms[key]);
                        const someEnabled = sectionScreens.some((key) => screenPerms[key]);
                        const enabledCount = sectionScreens.filter((key) => screenPerms[key]).length;

                        return (
                            <Card key={section.title}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3 flex-1">
                                            <Icon className="h-5 w-5 mt-0.5 text-primary" />
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <CardTitle className="text-base">{section.title}</CardTitle>
                                                    <Badge variant="outline" className="text-xs">
                                                        {enabledCount}/{sectionScreens.length}
                                                    </Badge>
                                                </div>
                                                <CardDescription className="text-xs mt-1">
                                                    {section.description}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        {!readonly && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {
                                                        section.screens.forEach(screen => {
                                                            updatePermission('screens', screen.key, true);
                                                        });
                                                    }}
                                                    className="text-xs text-primary hover:underline whitespace-nowrap"
                                                    disabled={allEnabled}
                                                >
                                                    Enable All
                                                </button>
                                                <span className="text-muted-foreground">|</span>
                                                <button
                                                    onClick={() => {
                                                        section.screens.forEach(screen => {
                                                            updatePermission('screens', screen.key, false);
                                                        });
                                                    }}
                                                    className="text-xs text-muted-foreground hover:underline whitespace-nowrap"
                                                    disabled={!someEnabled}
                                                >
                                                    Disable All
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 gap-3">
                                        {section.screens.map((screen) => (
                                            <div key={screen.key} className="flex items-start space-x-3 p-2 rounded-md hover:bg-muted/50">
                                                <Checkbox
                                                    id={`screen-${screen.key}`}
                                                    checked={screenPerms[screen.key]}
                                                    onCheckedChange={(checked) =>
                                                        updatePermission('screens', screen.key, checked)
                                                    }
                                                    disabled={readonly}
                                                    className="mt-0.5"
                                                />
                                                <div className="flex-1">
                                                    <Label
                                                        htmlFor={`screen-${screen.key}`}
                                                        className={`text-sm font-medium cursor-pointer ${readonly ? 'cursor-default' : ''}`}
                                                    >
                                                        {screen.label}
                                                    </Label>
                                                    <p className="text-xs text-muted-foreground mt-0.5">
                                                        {screen.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </TabsContent>

                {/* Operation Permissions Tab */}
                <TabsContent value="operations" className="space-y-4 mt-4">
                    <div className="text-sm text-muted-foreground mb-4">
                        {readonly ? 'Viewing operation permissions' : 'Configure what operations user can perform within each module'}
                    </div>

                    {permissionSections.map((section) => {
                        const Icon = section.icon;
                        const categoryPerms = permissions[section.key];
                        const allEnabled = section.permissions.every(p => categoryPerms[p.key]);
                        const someEnabled = section.permissions.some(p => categoryPerms[p.key]);
                        const enabledCount = section.permissions.filter(p => categoryPerms[p.key]).length;

                        return (
                            <Card key={section.key}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3 flex-1">
                                            <Icon className="h-5 w-5 mt-0.5 text-primary" />
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <CardTitle className="text-base">{section.title}</CardTitle>
                                                    <Badge variant="outline" className="text-xs">
                                                        {enabledCount}/{section.permissions.length}
                                                    </Badge>
                                                </div>
                                                <CardDescription className="text-xs mt-1">
                                                    {section.description}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        {!readonly && (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => toggleAllInCategory(section.key, true)}
                                                    className="text-xs text-primary hover:underline whitespace-nowrap"
                                                    disabled={allEnabled}
                                                >
                                                    Enable All
                                                </button>
                                                <span className="text-muted-foreground">|</span>
                                                <button
                                                    onClick={() => toggleAllInCategory(section.key, false)}
                                                    className="text-xs text-muted-foreground hover:underline whitespace-nowrap"
                                                    disabled={!someEnabled}
                                                >
                                                    Disable All
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                        {section.permissions.map((perm) => (
                                            <div key={perm.key} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`${section.key}-${perm.key}`}
                                                    checked={categoryPerms[perm.key]}
                                                    onCheckedChange={(checked) =>
                                                        updatePermission(section.key, perm.key, !!checked)
                                                    }
                                                    disabled={readonly}
                                                />
                                                <Label
                                                    htmlFor={`${section.key}-${perm.key}`}
                                                    className={`text-sm font-normal cursor-pointer ${readonly ? 'cursor-default' : ''}`}
                                                >
                                                    {perm.label}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default PermissionsManager;
