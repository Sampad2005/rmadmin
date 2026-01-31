"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { 
  Search, 
  Filter, 
  Users, 
  Shield, 
  Edit2, 
  Trash2, 
  Plus, 
  Eye,
  EyeOff,
  Check,
  X,
  ArrowUpDown,
  MoreVertical,
  UserCheck,
  Settings
} from "lucide-react";

type Role = {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  permissions: string[];
  createdAt: string;
  isActive: boolean;
};

type PermissionCategory = {
  name: string;
  permissions: string[];
};

export default function ManageRolesPage() {
  const router = useRouter();
  
  const [roles, setRoles] = useState<Role[]>([
    {
      id: "1",
      name: "Administrator",
      description: "Full system access and management rights",
      memberCount: 4,
      permissions: ["all"],
      createdAt: "2024-01-15",
      isActive: true
    },
    {
      id: "2",
      name: "Head Doctor",
      description: "Medical staff management and patient oversight",
      memberCount: 8,
      permissions: ["patients.view", "patients.edit", "staff.view", "reports.view"],
      createdAt: "2024-02-20",
      isActive: true
    },
    {
      id: "3",
      name: "Senior Nurse",
      description: "Patient care coordination and basic medical tasks",
      memberCount: 15,
      permissions: ["patients.view", "patients.edit", "medication.view"],
      createdAt: "2024-03-10",
      isActive: true
    },
    {
      id: "4",
      name: "Lab Technician",
      description: "Lab test management and results processing",
      memberCount: 12,
      permissions: ["lab.view", "lab.edit", "patients.view"],
      createdAt: "2024-03-25",
      isActive: true
    },
    {
      id: "5",
      name: "Receptionist",
      description: "Patient registration and appointment scheduling",
      memberCount: 10,
      permissions: ["patients.view", "appointments.view", "appointments.edit"],
      createdAt: "2024-04-05",
      isActive: true
    },
    {
      id: "6",
      name: "Pharmacist",
      description: "Medication dispensing and inventory management",
      memberCount: 7,
      permissions: ["pharmacy.view", "pharmacy.edit", "patients.view"],
      createdAt: "2024-04-12",
      isActive: true
    }
  ]);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showAddRole, setShowAddRole] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [newRole, setNewRole] = useState({
    name: "",
    description: "",
    permissions: [] as string[]
  });
  
  const permissionCategories: PermissionCategory[] = [
    {
      name: "Patient Management",
      permissions: ["patients.view", "patients.edit", "patients.delete", "patients.create"]
    },
    {
      name: "Staff Management",
      permissions: ["staff.view", "staff.edit", "staff.delete", "staff.create"]
    },
    {
      name: "Appointments",
      permissions: ["appointments.view", "appointments.edit", "appointments.delete", "appointments.create"]
    },
    {
      name: "Medical Records",
      permissions: ["records.view", "records.edit", "records.delete", "records.create"]
    },
    {
      name: "Lab & Tests",
      permissions: ["lab.view", "lab.edit", "lab.delete", "lab.create"]
    },
    {
      name: "Pharmacy",
      permissions: ["pharmacy.view", "pharmacy.edit", "pharmacy.delete", "pharmacy.create"]
    },
    {
      name: "Billing",
      permissions: ["billing.view", "billing.edit", "billing.delete", "billing.create"]
    },
    {
      name: "Reports",
      permissions: ["reports.view", "reports.generate", "reports.export"]
    }
  ];
  
  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleDeleteRole = (id: string) => {
    if (confirm("Are you sure you want to delete this role? This action cannot be undone.")) {
      setRoles(roles.filter(role => role.id !== id));
    }
  };
  
  const handleToggleRoleStatus = (id: string) => {
    setRoles(roles.map(role =>
      role.id === id ? { ...role, isActive: !role.isActive } : role
    ));
  };
  
  const handleAddRole = () => {
    if (!newRole.name.trim()) {
      alert("Please enter a role name");
      return;
    }
    
    const newRoleData: Role = {
      id: Date.now().toString(),
      name: newRole.name,
      description: newRole.description,
      memberCount: 0,
      permissions: newRole.permissions,
      createdAt: new Date().toISOString().split('T')[0],
      isActive: true
    };
    
    setRoles([...roles, newRoleData]);
    setNewRole({ name: "", description: "", permissions: [] });
    setShowAddRole(false);
  };
  
  const handleUpdateRole = () => {
    if (!editingRole) return;
    
    setRoles(roles.map(role =>
      role.id === editingRole.id ? editingRole : role
    ));
    setEditingRole(null);
  };
  
  const handlePermissionToggle = (permission: string) => {
    if (editingRole) {
      const updatedPermissions = editingRole.permissions.includes(permission)
        ? editingRole.permissions.filter(p => p !== permission)
        : [...editingRole.permissions, permission];
      
      setEditingRole({ ...editingRole, permissions: updatedPermissions });
    } else {
      const updatedPermissions = newRole.permissions.includes(permission)
        ? newRole.permissions.filter(p => p !== permission)
        : [...newRole.permissions, permission];
      
      setNewRole({ ...newRole, permissions: updatedPermissions });
    }
  };
  
  const getPermissionDisplayName = (permission: string) => {
    const mapping: Record<string, string> = {
      "patients.view": "View Patients",
      "patients.edit": "Edit Patients",
      "patients.delete": "Delete Patients",
      "patients.create": "Create Patients",
      "staff.view": "View Staff",
      "staff.edit": "Edit Staff",
      "staff.delete": "Delete Staff",
      "staff.create": "Create Staff",
      "appointments.view": "View Appointments",
      "appointments.edit": "Edit Appointments",
      "appointments.delete": "Delete Appointments",
      "appointments.create": "Create Appointments",
      "records.view": "View Medical Records",
      "records.edit": "Edit Medical Records",
      "records.delete": "Delete Medical Records",
      "records.create": "Create Medical Records",
      "lab.view": "View Lab Tests",
      "lab.edit": "Edit Lab Tests",
      "lab.delete": "Delete Lab Tests",
      "lab.create": "Create Lab Tests",
      "pharmacy.view": "View Pharmacy",
      "pharmacy.edit": "Edit Pharmacy",
      "pharmacy.delete": "Delete Pharmacy",
      "pharmacy.create": "Create Pharmacy",
      "billing.view": "View Billing",
      "billing.edit": "Edit Billing",
      "billing.delete": "Delete Billing",
      "billing.create": "Create Billing",
      "reports.view": "View Reports",
      "reports.generate": "Generate Reports",
      "reports.export": "Export Reports"
    };
    
    return mapping[permission] || permission;
  };
  
  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* ===== HEADER ===== */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Manage Roles
                </h1>
                <p className="text-sm text-slate-700 mt-1">
                  Define and manage user roles with specific permissions
                </p>
              </div>
              
              <button
                onClick={() => setShowAddRole(true)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600
                text-white font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl 
                hover:from-teal-700 hover:to-cyan-700 transition-all duration-300"
              >
                <Plus size={18} />
                Add New Role
              </button>
            </div>
            
            {/* ===== SEARCH AND FILTER ===== */}
            <div className="rounded-2xl p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 
                  text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search roles by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 
                    bg-white text-slate-900 outline-none focus:ring-2 
                    focus:ring-cyan-500/30 focus:border-cyan-500"
                  />
                </div>
                
                <div className="flex items-center gap-3">
                  <button className="px-4 py-3 rounded-xl border border-slate-300 
                  bg-white text-slate-700 font-medium flex items-center gap-2 
                  hover:bg-slate-50 transition">
                    <Filter size={18} />
                    Filter
                  </button>
                  <button className="px-4 py-3 rounded-xl border border-slate-300 
                  bg-white text-slate-700 font-medium flex items-center gap-2 
                  hover:bg-slate-50 transition">
                    <ArrowUpDown size={18} />
                    Sort
                  </button>
                </div>
              </div>
            </div>
            
            {/* ===== ROLES GRID ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className={`bg-white/95 backdrop-blur-sm border rounded-2xl shadow-lg 
                  p-6 space-y-4 transition-all duration-200 hover:shadow-xl
                  ${role.isActive ? 'border-slate-200' : 'border-amber-200'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 
                      to-cyan-500 flex items-center justify-center">
                        <Shield className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900">{role.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium
                          ${role.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-amber-100 text-amber-800'
                          }`}>
                            {role.isActive ? 'Active' : 'Inactive'}
                          </span>
                          <span className="text-xs text-slate-500">
                            Created {role.createdAt}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <button className="p-2 hover:bg-slate-100 rounded-lg">
                        <MoreVertical size={20} className="text-slate-500" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {role.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-slate-500" />
                      <span className="text-sm text-slate-700">
                        {role.memberCount} members
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingRole(role)}
                        className="p-2 text-slate-600 hover:text-teal-600 hover:bg-teal-50 
                        rounded-lg transition"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleToggleRoleStatus(role.id)}
                        className="p-2 text-slate-600 hover:text-amber-600 hover:bg-amber-50 
                        rounded-lg transition"
                      >
                        {role.isActive ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      {role.name !== "Administrator" && (
                        <button
                          onClick={() => handleDeleteRole(role.id)}
                          className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 
                          rounded-lg transition"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* ===== PERMISSIONS SUMMARY ===== */}
            {selectedRole && (
              <div className="bg-white/95 backdrop-blur-sm border border-slate-200 
              rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">
                    Permissions for {selectedRole.name}
                  </h2>
                  <button
                    onClick={() => setSelectedRole(null)}
                    className="p-2 hover:bg-slate-100 rounded-lg"
                  >
                    <X size={20} />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {permissionCategories.map((category) => (
                    <div key={category.name} className="space-y-3">
                      <h3 className="font-semibold text-slate-800">{category.name}</h3>
                      <div className="space-y-2">
                        {category.permissions.map((permission) => (
                          <div
                            key={permission}
                            className="flex items-center gap-3"
                          >
                            <div className={`w-5 h-5 rounded border flex items-center justify-center
                              ${selectedRole.permissions.includes('all') || 
                                selectedRole.permissions.includes(permission)
                                ? 'bg-teal-500 border-teal-500'
                                : 'bg-white border-slate-300'
                              }`}
                            >
                              {(selectedRole.permissions.includes('all') || 
                                selectedRole.permissions.includes(permission)) && (
                                <Check size={12} className="text-white" />
                              )}
                            </div>
                            <span className="text-sm text-slate-700">
                              {getPermissionDisplayName(permission)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
      
      {/* ===== ADD/EDIT ROLE MODAL ===== */}
      {(showAddRole || editingRole) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center 
        justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] 
          overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">
                {editingRole ? 'Edit Role' : 'Add New Role'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Configure role details and permissions
              </p>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-2">
                    Role Name *
                  </label>
                  <input
                    type="text"
                    value={editingRole ? editingRole.name : newRole.name}
                    onChange={(e) => 
                      editingRole 
                        ? setEditingRole({ ...editingRole, name: e.target.value })
                        : setNewRole({ ...newRole, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 
                    bg-white text-slate-900 outline-none focus:ring-2 
                    focus:ring-cyan-500/30 focus:border-cyan-500"
                    placeholder="e.g., Senior Nurse"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-2">
                    Status
                  </label>
                  <select
                    value={editingRole ? (editingRole.isActive ? "active" : "inactive") : "active"}
                    onChange={(e) => 
                      editingRole && setEditingRole({ 
                        ...editingRole, 
                        isActive: e.target.value === "active" 
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 
                    bg-white text-slate-900 outline-none focus:ring-2 
                    focus:ring-cyan-500/30 focus:border-cyan-500"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  Description
                </label>
                <textarea
                  value={editingRole ? editingRole.description : newRole.description}
                  onChange={(e) => 
                    editingRole 
                      ? setEditingRole({ ...editingRole, description: e.target.value })
                      : setNewRole({ ...newRole, description: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 
                  bg-white text-slate-900 outline-none focus:ring-2 
                  focus:ring-cyan-500/30 focus:border-cyan-500 min-h-[100px]"
                  placeholder="Describe the role responsibilities..."
                />
              </div>
              
              {/* ===== PERMISSIONS SELECTION ===== */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">Permissions</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const allPermissions = permissionCategories.flatMap(c => c.permissions);
                      if (editingRole) {
                        setEditingRole({
                          ...editingRole,
                          permissions: editingRole.permissions.length === allPermissions.length 
                            ? [] 
                            : allPermissions
                        });
                      } else {
                        setNewRole({
                          ...newRole,
                          permissions: newRole.permissions.length === allPermissions.length 
                            ? [] 
                            : allPermissions
                        });
                      }
                    }}
                    className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                  >
                    {editingRole 
                      ? (editingRole.permissions.length === permissionCategories.flatMap(c => c.permissions).length
                        ? 'Deselect All'
                        : 'Select All')
                      : (newRole.permissions.length === permissionCategories.flatMap(c => c.permissions).length
                        ? 'Deselect All'
                        : 'Select All')
                    }
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto p-2">
                  {permissionCategories.map((category) => (
                    <div key={category.name} className="space-y-3">
                      <h4 className="font-medium text-slate-800">{category.name}</h4>
                      <div className="space-y-2">
                        {category.permissions.map((permission) => {
                          const isSelected = editingRole 
                            ? editingRole.permissions.includes(permission)
                            : newRole.permissions.includes(permission);
                          
                          return (
                            <label
                              key={permission}
                              className="flex items-center gap-3 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handlePermissionToggle(permission)}
                                className="hidden"
                              />
                              <div className={`w-5 h-5 rounded border flex items-center justify-center
                                ${isSelected
                                  ? 'bg-teal-500 border-teal-500'
                                  : 'bg-white border-slate-300'
                                }`}
                              >
                                {isSelected && (
                                  <Check size={12} className="text-white" />
                                )}
                              </div>
                              <span className="text-sm text-slate-700">
                                {getPermissionDisplayName(permission)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-slate-200 flex justify-end gap-4">
              <button
                onClick={() => {
                  setShowAddRole(false);
                  setEditingRole(null);
                  setNewRole({ name: "", description: "", permissions: [] });
                }}
                className="px-6 py-3 rounded-xl border border-slate-300 
                text-slate-700 font-medium hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={editingRole ? handleUpdateRole : handleAddRole}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600
                text-white font-semibold hover:from-teal-700 hover:to-cyan-700 
                transition flex items-center gap-2"
              >
                <Settings size={18} />
                {editingRole ? 'Update Role' : 'Create Role'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}