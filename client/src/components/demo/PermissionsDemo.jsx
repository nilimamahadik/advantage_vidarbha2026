import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PermissionsManager, { getDefaultPermissions } from '@/components/shared/PermissionsManager';
import {
    UserCog,
    Shield,
    CheckCircle2,
    XCircle,
    Users,
    Building2,
    Store
} from 'lucide-react';

/**
 * Demo component showing different permission templates
 * यह component different roles के लिए permission templates दिखाता है
 */
const PermissionsDemo = () => {
    const [selectedTemplate, setSelectedTemplate] = useState < string > ('event-manager');

    // Permission Templates
    const templates = {
        'event-manager': {
            name: 'Event Manager',
            description: 'Full event management access',
            icon: UserCog,
            color: 'bg-blue-500',
            permissions: {
                dashboard: { view: true, analytics: true },
                events: { view: true, create: true, edit: true, delete: true, publish: true },
                users: { view: true, create: false, edit: false, delete: false, manageRoles: false },
                exhibitors: { view: true, approve: true, edit: true, delete: false },
                booths: { view: true, create: true, edit: true, delete: false, assign: true },
                financial: { viewReports: false, processPayments: false, issueRefunds: false, viewTransactions: false },
                content: { view: true, create: true, edit: true, delete: false, publish: true },
                reports: { view: true, export: true, schedule: false },
                settings: { view: true, edit: false },
            },
        },
        'finance-officer': {
            name: 'Finance Officer',
            description: 'Financial operations and reports',
            icon: Shield,
            color: 'bg-green-500',
            permissions: {
                dashboard: { view: true, analytics: true },
                events: { view: true, create: false, edit: false, delete: false, publish: false },
                users: { view: true, create: false, edit: false, delete: false, manageRoles: false },
                exhibitors: { view: true, approve: false, edit: false, delete: false },
                booths: { view: true, create: false, edit: false, delete: false, assign: false },
                financial: { viewReports: true, processPayments: true, issueRefunds: true, viewTransactions: true },
                content: { view: true, create: false, edit: false, delete: false, publish: false },
                reports: { view: true, export: true, schedule: true },
                settings: { view: false, edit: false },
            },
        },
        'support-executive': {
            name: 'Support Executive',
            description: 'Customer support and basic operations',
            icon: Users,
            color: 'bg-purple-500',
            permissions: {
                dashboard: { view: true, analytics: false },
                events: { view: true, create: false, edit: false, delete: false, publish: false },
                users: { view: true, create: false, edit: true, delete: false, manageRoles: false },
                exhibitors: { view: true, approve: false, edit: true, delete: false },
                booths: { view: true, create: false, edit: false, delete: false, assign: false },
                financial: { viewReports: false, processPayments: false, issueRefunds: false, viewTransactions: false },
                content: { view: true, create: false, edit: false, delete: false, publish: false },
                reports: { view: true, export: false, schedule: false },
                settings: { view: false, edit: false },
            },
        },
        'content-creator': {
            name: 'Content Creator',
            description: 'Content management and creation',
            icon: Building2,
            color: 'bg-orange-500',
            permissions: {
                dashboard: { view: true, analytics: false },
                events: { view: true, create: false, edit: false, delete: false, publish: false },
                users: { view: false, create: false, edit: false, delete: false, manageRoles: false },
                exhibitors: { view: true, approve: false, edit: false, delete: false },
                booths: { view: true, create: false, edit: false, delete: false, assign: false },
                financial: { viewReports: false, processPayments: false, issueRefunds: false, viewTransactions: false },
                content: { view: true, create: true, edit: true, delete: false, publish: false },
                reports: { view: false, export: false, schedule: false },
                settings: { view: false, edit: false },
            },
        },
        'booth-manager': {
            name: 'Booth Manager',
            description: 'Booth allocation and management',
            icon: Store,
            color: 'bg-cyan-500',
            permissions: {
                dashboard: { view: true, analytics: false },
                events: { view: true, create: false, edit: false, delete: false, publish: false },
                users: { view: false, create: false, edit: false, delete: false, manageRoles: false },
                exhibitors: { view: true, approve: false, edit: true, delete: false },
                booths: { view: true, create: true, edit: true, delete: false, assign: true },
                financial: { viewReports: false, processPayments: false, issueRefunds: false, viewTransactions: false },
                content: { view: true, create: false, edit: false, delete: false, publish: false },
                reports: { view: true, export: false, schedule: false },
                settings: { view: false, edit: false },
            },
        },
    };

    const currentTemplate = templates[selectedTemplate] || templates['event-manager'];

    const countPermissions = (permissions) => {
        let enabled = 0;
        let total = 0;
        Object.values(permissions).forEach((category) => {
            Object.values(category).forEach((value) => {
                total++;
                if (value) enabled++;
            });
        });
        return { enabled, total };
    };

    return (
        <div className="space-y-6 p-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield className="h-6 w-6" />
                        Permission Templates Demo
                    </CardTitle>
                    <CardDescription>
                        विभिन्न roles के लिए permission templates देखें
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {/* Template Selection */}
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                        {Object.entries(templates).map(([key, template]) => {
                            const Icon = template.icon;
                            const stats = countPermissions(template.permissions);
                            const isSelected = selectedTemplate === key;

                            return (
                                <Card
                                    key={key}
                                    className={`cursor-pointer transition-all hover:shadow-lg ${isSelected ? 'ring-2 ring-primary' : ''
                                        }`}
                                    onClick={() => setSelectedTemplate(key)}
                                >
                                    <CardHeader className="pb-3">
                                        <div className={`w-10 h-10 rounded-lg ${template.color} flex items-center justify-center mb-2`}>
                                            <Icon className="h-5 w-5 text-white" />
                                        </div>
                                        <CardTitle className="text-sm">{template.name}</CardTitle>
                                        <CardDescription className="text-xs">
                                            {template.description}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center gap-2 text-xs">
                                            <CheckCircle2 className="h-3 w-3 text-green-500" />
                                            <span>{stats.enabled}/{stats.total} Enabled</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    {/* Selected Template Details */}
                    <Card className="bg-muted/50">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {React.createElement(currentTemplate.icon, { className: 'h-6 w-6' })}
                                    <div>
                                        <CardTitle>{currentTemplate.name}</CardTitle>
                                        <CardDescription>{currentTemplate.description}</CardDescription>
                                    </div>
                                </div>
                                <Badge className={currentTemplate.color}>
                                    {countPermissions(currentTemplate.permissions).enabled} Permissions Active
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Tabs defaultValue="visual" className="w-full">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="visual">Visual View</TabsTrigger>
                                    <TabsTrigger value="detailed">Detailed View</TabsTrigger>
                                </TabsList>

                                <TabsContent value="visual" className="mt-4">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {Object.entries(currentTemplate.permissions).map(([category, perms]) => {
                                            const enabled = Object.values(perms).filter(Boolean).length;
                                            const total = Object.values(perms).length;
                                            const allEnabled = enabled === total;
                                            const someEnabled = enabled > 0 && enabled < total;

                                            return (
                                                <Card key={category}>
                                                    <CardHeader className="pb-3">
                                                        <div className="flex items-center justify-between">
                                                            <CardTitle className="text-sm capitalize">
                                                                {category.replace('_', ' ')}
                                                            </CardTitle>
                                                            {allEnabled ? (
                                                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                                            ) : someEnabled ? (
                                                                <Badge variant="outline" className="text-xs">
                                                                    Partial
                                                                </Badge>
                                                            ) : (
                                                                <XCircle className="h-4 w-4 text-gray-400" />
                                                            )}
                                                        </div>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-sm text-muted-foreground">
                                                            {enabled}/{total} enabled
                                                        </div>
                                                        <div className="mt-2 space-y-1">
                                                            {Object.entries(perms).map(([perm, value]) => (
                                                                <div key={perm} className="flex items-center gap-2 text-xs">
                                                                    {value ? (
                                                                        <CheckCircle2 className="h-3 w-3 text-green-500" />
                                                                    ) : (
                                                                        <XCircle className="h-3 w-3 text-gray-300" />
                                                                    )}
                                                                    <span className={value ? '' : 'text-muted-foreground'}>
                                                                        {perm.replace(/([A-Z])/g, ' $1').trim()}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </TabsContent>

                                <TabsContent value="detailed" className="mt-4">
                                    <PermissionsManager
                                        permissions={currentTemplate.permissions}
                                        onChange={() => { }}
                                        readonly={true}
                                    />
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>

                    {/* Usage Instructions */}
                    <Card className="mt-6 border-dashed">
                        <CardHeader>
                            <CardTitle className="text-base">कैसे इस्तेमाल करें?</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <div className="flex items-start gap-2">
                                <Badge className="mt-0.5">1</Badge>
                                <span>User Management में जाएं</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <Badge className="mt-0.5">2</Badge>
                                <span>नया user add करें या existing user को edit करें</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <Badge className="mt-0.5">3</Badge>
                                <span>"Permissions & Access" tab में जाएं</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <Badge className="mt-0.5">4</Badge>
                                <span>ऊपर दिए गए templates के according permissions set करें</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <Badge className="mt-0.5">5</Badge>
                                <span>या अपनी जरूरत के according individual permissions को enable/disable करें</span>
                            </div>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
        </div>
    );
};

export default PermissionsDemo;
