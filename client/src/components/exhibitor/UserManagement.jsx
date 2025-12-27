import React, { useState } from 'react';
import { User, UserPermissions } from '@/types';
import { Button } from '@/components/ui/button';
import PermissionsManager, { getDefaultPermissions } from '@/components/shared/PermissionsManager';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Plus, Edit, Trash2, UserPlus, Mail, Phone, Building, Shield } from 'lucide-react';
import { toast } from 'sonner';



const UserManagement = () => {
    // Exhibitors manage their own team members
    const [teamMembers, setTeamMembers] = useState([
        {
            id: 'team-1',
            name: 'Rahul Kumar',
            email: 'rahul@techcorp.com',
            phone: '+91 9876543220',
            position: 'Sales Manager',
            department: 'Sales',
            accessLevel: 'manager',
            createdAt: '2024-01-10',
        },
        {
            id: 'team-2',
            name: 'Sneha Patel',
            email: 'sneha@techcorp.com',
            phone: '+91 9876543221',
            position: 'Marketing Lead',
            department: 'Marketing',
            accessLevel: 'staff',
            createdAt: '2024-01-15',
        },
        {
            id: 'team-3',
            name: 'Arjun Singh',
            email: 'arjun@techcorp.com',
            phone: '+91 9876543222',
            position: 'Product Specialist',
            department: 'Product',
            accessLevel: 'data_entry_operator',
            createdAt: '2024-02-01',
        },
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isPermissionsDialogOpen, setIsPermissionsDialogOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [memberPermissions, setMemberPermissions] = useState(getDefaultPermissions());
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        position: '',
        department: '',
        accessLevel: 'staff',
    });

    const getAccessLevelBadge = (level) => {
        const colors = {
            manager: 'bg-blue-500',
            staff: 'bg-green-500',
            data_entry_operator: 'bg-yellow-500',
            viewer: 'bg-gray-500',
        };
        return colors[level];
    };

    const filteredMembers = teamMembers.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddMember = () => {
        const newMember = {
            id: `team-${Date.now()}`,
            ...formData,
            permissions: memberPermissions,
            createdAt: new Date().toISOString().split('T')[0],
        };
        setTeamMembers([...teamMembers, newMember]);
        setIsAddDialogOpen(false);
        resetForm();
        toast.success('Team member added successfully!');
    };

    const handleEditMember = () => {
        if (!selectedMember) return;
        setTeamMembers(teamMembers.map(member =>
            member.id === selectedMember.id
                ? { ...member, ...formData, permissions: memberPermissions }
                : member
        ));
        setIsEditDialogOpen(false);
        setSelectedMember(null);
        resetForm();
        toast.success('Team member updated successfully!');
    };

    const handleDeleteMember = () => {
        if (!selectedMember) return;
        setTeamMembers(teamMembers.filter(member => member.id !== selectedMember.id));
        setIsDeleteDialogOpen(false);
        setSelectedMember(null);
        toast.success('Team member removed successfully!');
    };

    const openEditDialog = (member) => {
        setSelectedMember(member);
        setFormData({
            name: member.name,
            email: member.email,
            phone: member.phone,
            position: member.position,
            department: member.department,
            accessLevel: member.accessLevel,
        });
        setMemberPermissions(member.permissions || getDefaultPermissions());
        setIsEditDialogOpen(true);
    };

    const openDeleteDialog = (member) => {
        setSelectedMember(member);
        setIsDeleteDialogOpen(true);
    };

    const openPermissionsDialog = (member) => {
        setSelectedMember(member);
        setMemberPermissions(member.permissions || getDefaultPermissions());
        setIsPermissionsDialogOpen(true);
    };

    const handleUpdatePermissions = () => {
        if (!selectedMember) return;
        setTeamMembers(teamMembers.map(member =>
            member.id === selectedMember.id
                ? { ...member, permissions: memberPermissions }
                : member
        ));
        setIsPermissionsDialogOpen(false);
        setSelectedMember(null);
        toast.success('Permissions updated successfully!');
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            position: '',
            department: '',
            accessLevel: 'staff',
        });
        setMemberPermissions(getDefaultPermissions());
    };

    const getStats = () => {
        return {
            total: teamMembers.length,
            managers: teamMembers.filter(m => m.accessLevel === 'manager').length,
            staff: teamMembers.filter(m => m.accessLevel === 'staff').length,
            dataEntry: teamMembers.filter(m => m.accessLevel === 'data_entry_operator').length,
            viewers: teamMembers.filter(m => m.accessLevel === 'viewer').length,
        };
    };

    const stats = getStats();

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Members</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Managers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.managers}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Staff</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.staff}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Data Entry</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.dataEntry}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Viewers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.viewers}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <UserPlus className="h-6 w-6" />
                                Team Members
                            </CardTitle>
                            <CardDescription>
                                Manage your booth and exhibition team members
                            </CardDescription>
                        </div>
                        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                            <DialogTrigger asChild>
                                <Button onClick={() => resetForm()}>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add Member
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                    <DialogTitle>Add Team Member</DialogTitle>
                                    <DialogDescription>
                                        Add a new member to your exhibition team and configure permissions
                                    </DialogDescription>
                                </DialogHeader>
                                <Tabs defaultValue="basic" className="w-full">
                                    <TabsList className="grid w-full grid-cols-2">
                                        <TabsTrigger value="basic">Basic Information</TabsTrigger>
                                        <TabsTrigger value="permissions">Permissions & Access</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="basic" className="space-y-4 mt-4">
                                        <div>
                                            <Label htmlFor="name">Name</Label>
                                            <Input
                                                id="name"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="Enter full name"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="email">Email</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="user@example.com"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="phone">Phone</Label>
                                            <Input
                                                id="phone"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                placeholder="+91 9876543210"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="position">Position</Label>
                                            <Input
                                                id="position"
                                                value={formData.position}
                                                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                                placeholder="e.g., Sales Manager"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="department">Department</Label>
                                            <Input
                                                id="department"
                                                value={formData.department}
                                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                                placeholder="e.g., Sales, Marketing"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="accessLevel">Access Level</Label>
                                            <select
                                                id="accessLevel"
                                                value={formData.accessLevel}
                                                onChange={(e) => setFormData({ ...formData, accessLevel: e.target.value })}
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                            >
                                                <option value="manager">Manager - Full team access</option>
                                                <option value="staff">Staff - Standard access</option>
                                                <option value="data_entry_operator">Data Entry - Limited access</option>
                                                <option value="viewer">Viewer - Read-only access</option>
                                            </select>
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="permissions" className="mt-4">
                                        <PermissionsManager
                                            permissions={memberPermissions}
                                            onChange={setMemberPermissions}
                                        />
                                    </TabsContent>
                                </Tabs>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                                    <Button onClick={handleAddMember}>Add Member</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* Search */}
                    <div className="mb-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name, email, position, or department..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>

                    {/* Team Members Table */}
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead>Position</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Access Level</TableHead>
                                    <TableHead>Joined</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredMembers.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center text-muted-foreground">
                                            No team members found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredMembers.map(member => (
                                        <TableRow key={member.id}>
                                            <TableCell className="font-medium">{member.name}</TableCell>
                                            <TableCell>
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Mail className="h-3 w-3 text-muted-foreground" />
                                                        {member.email}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Phone className="h-3 w-3" />
                                                        {member.phone}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{member.position}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Building className="h-3 w-3 text-muted-foreground" />
                                                    {member.department}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={getAccessLevelBadge(member.accessLevel)}>
                                                    {member.accessLevel.toUpperCase()}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{new Date(member.createdAt).toLocaleDateString()}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => openPermissionsDialog(member)}
                                                        title="Manage Permissions"
                                                    >
                                                        <Shield className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => openEditDialog(member)}
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => openDeleteDialog(member)}
                                                    >
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="mt-4 text-sm text-muted-foreground">
                        Showing {filteredMembers.length} of {teamMembers.length} team members
                    </div>
                </CardContent>
            </Card>

            {/* Edit Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Team Member</DialogTitle>
                        <DialogDescription>
                            Update team member information and permissions
                        </DialogDescription>
                    </DialogHeader>
                    <Tabs defaultValue="basic" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="basic">Basic Information</TabsTrigger>
                            <TabsTrigger value="permissions">Permissions & Access</TabsTrigger>
                        </TabsList>
                        <TabsContent value="basic" className="space-y-4 mt-4">
                            <div>
                                <Label htmlFor="edit-name">Name</Label>
                                <Input
                                    id="edit-name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="edit-email">Email</Label>
                                <Input
                                    id="edit-email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="edit-phone">Phone</Label>
                                <Input
                                    id="edit-phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="edit-position">Position</Label>
                                <Input
                                    id="edit-position"
                                    value={formData.position}
                                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="edit-department">Department</Label>
                                <Input
                                    id="edit-department"
                                    value={formData.department}
                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="edit-accessLevel">Access Level</Label>
                                <select
                                    id="edit-accessLevel"
                                    value={formData.accessLevel}
                                    onChange={(e) => setFormData({ ...formData, accessLevel: e.target.value })}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                >
                                    <option value="manager">Manager - Full team access</option>
                                    <option value="staff">Staff - Standard access</option>
                                    <option value="data_entry_operator">Data Entry - Limited access</option>
                                    <option value="viewer">Viewer - Read-only access</option>
                                </select>
                            </div>
                        </TabsContent>
                        <TabsContent value="permissions" className="mt-4">
                            <PermissionsManager
                                permissions={memberPermissions}
                                onChange={setMemberPermissions}
                            />
                        </TabsContent>
                    </Tabs>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleEditMember}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Permissions Dialog */}
            <Dialog open={isPermissionsDialogOpen} onOpenChange={setIsPermissionsDialogOpen}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Manage Permissions - {selectedMember?.name}</DialogTitle>
                        <DialogDescription>
                            Configure screen access and operation permissions for this team member
                        </DialogDescription>
                    </DialogHeader>
                    <PermissionsManager
                        permissions={memberPermissions}
                        onChange={setMemberPermissions}
                    />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsPermissionsDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleUpdatePermissions}>Save Permissions</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Remove Team Member?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to remove <strong>{selectedMember?.name}</strong> from your team?
                            They will lose access to the booth management system.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteMember} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Remove
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};

export default UserManagement;
