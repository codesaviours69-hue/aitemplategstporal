import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Plus,
  ShieldCheck,
  Mail,
  CheckCircle2,
  Trash2,
  Lock,
  Building2,
  UserCheck,
} from 'lucide-react';
import { UserRole } from '../../types';
import { DeleteConfirmationModal } from '../../components/modals/DeleteConfirmationModal';

export const TeamView: React.FC = () => {
  const { currentBusiness, showToast } = useApp();

  const [teamMembers, setTeamMembers] = useState([
    {
      id: 'member-1',
      name: 'Aditya Patel',
      email: 'aditya@aitemplate.in',
      role: 'OWNER' as UserRole,
      status: 'ACTIVE',
      lastActive: 'Just now',
    },
    {
      id: 'member-2',
      name: 'Meera Sharma (CA)',
      email: 'meera.ca@auditfirm.com',
      role: 'ACCOUNTANT' as UserRole,
      status: 'ACTIVE',
      lastActive: '2 hours ago',
    },
    {
      id: 'member-3',
      name: 'Liam Richardson',
      email: 'liam@salesteam.co',
      role: 'EMPLOYEE' as UserRole,
      status: 'INVITED',
      lastActive: 'Pending accept',
    },
  ]);

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('ACCOUNTANT');
  const [memberToRemove, setMemberToRemove] = useState<{ id: string; name: string; email: string } | null>(null);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    setTeamMembers([
      ...teamMembers,
      {
        id: `member-${Date.now()}`,
        name: inviteName,
        email: inviteEmail,
        role: inviteRole,
        status: 'INVITED',
        lastActive: 'Pending accept',
      },
    ]);

    setIsInviteModalOpen(false);
    setInviteName('');
    setInviteEmail('');
    showToast(`Invitation sent to ${inviteEmail}`, 'success');
  };

  const handleConfirmRemove = () => {
    if (!memberToRemove) return;
    setTeamMembers(teamMembers.filter((m) => m.id !== memberToRemove.id));
    showToast(`${memberToRemove.name} removed from team`, 'success');
    setMemberToRemove(null);
  };

  return (
    <div id="team-rbac-view" className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Team Members & Role Permissions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage accountant, auditor, and employee access to {currentBusiness.name}.
          </p>
        </div>

        <button
          onClick={() => setIsInviteModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Invite Member / Accountant</span>
        </button>
      </div>

      {/* Team List Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">Active Workspace Users</h3>
          <span className="text-xs text-slate-500">{teamMembers.length} Members</span>
        </div>

        <div className="divide-y divide-slate-100">
          {teamMembers.map((member) => (
            <div key={member.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                  {member.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <span>{member.name}</span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        member.role === 'OWNER'
                          ? 'bg-indigo-100 text-indigo-800'
                          : member.role === 'ACCOUNTANT'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {member.role}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{member.email}</span>
                    <span>•</span>
                    <span>Last active: {member.lastActive}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                    member.status === 'ACTIVE'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {member.status}
                </span>

                {member.role !== 'OWNER' && (
                  <button
                    onClick={() => setMemberToRemove({ id: member.id, name: member.name, email: member.email })}
                    title="Remove Member"
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={memberToRemove !== null}
        title="Revoke Member Access"
        itemName={memberToRemove ? memberToRemove.name : ''}
        itemDetails={memberToRemove ? `Email: ${memberToRemove.email}` : undefined}
        onConfirm={handleConfirmRemove}
        onClose={() => setMemberToRemove(null)}
        confirmButtonText="Revoke Access"
      />

      {/* Permission Matrix Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">Role Permissions Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Feature Capability</th>
                <th className="p-3 text-center">Owner</th>
                <th className="p-3 text-center">Accountant / CA</th>
                <th className="p-3 text-center">Employee</th>
                <th className="p-3 text-center">Auditor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="p-3 font-medium text-slate-900">Create & Issue Invoices</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-slate-400">View Only</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-slate-900">Record Expenses & Input Tax Credit</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-slate-400">View Only</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-slate-900">View & Export Tax Liability Statements</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-slate-400">—</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-slate-900">Workspace Settings & 2FA Configuration</td>
                <td className="p-3 text-center text-emerald-600 font-bold">✓ Full</td>
                <td className="p-3 text-center text-slate-400">—</td>
                <td className="p-3 text-center text-slate-400">—</td>
                <td className="p-3 text-center text-slate-400">—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Invite Workspace User</h3>
              <p className="text-xs text-slate-500">Add an accountant or team member to {currentBusiness.name}</p>
            </div>

            <form onSubmit={handleInvite} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Meera Sharma"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="meera@accountant.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Assigned Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold"
                >
                  <option value="ACCOUNTANT">Accountant (Manage Invoices, Expenses & Tax Reports)</option>
                  <option value="EMPLOYEE">Employee (Create Invoices & Record Expenses)</option>
                  <option value="AUDITOR">Auditor (View-Only Compliance Verification)</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md shadow-indigo-200"
                >
                  Send Workspace Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
