import React, { useState, useEffect } from 'react';
import { mockService } from '../services/mockService';
import { generateBlogContent } from '../services/geminiService';
import { User, Blog, UserRole, UserStatus } from '../types';
import { Button, Input, Select, StatusBadge, Spinner } from '../components/Shared';
import Swal from 'sweetalert2';
import { Trash2, CheckCircle, XCircle, Shield, MoreVertical, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AllUsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    let all = mockService.getUsers();
    if (filter) all = all.filter(u => u.status === filter);
    setUsers(all);
  }, [filter]);

  const handleAction = (userId: string, action: string) => {
    const all = mockService.getUsers();
    let updated = [...all];
    const idx = updated.findIndex(u => u._id === userId);
    
    if (idx === -1) return;

    if (action === 'block') updated[idx].status = UserStatus.BLOCKED;
    if (action === 'unblock') updated[idx].status = UserStatus.ACTIVE;
    if (action === 'volunteer') updated[idx].role = UserRole.VOLUNTEER;
    if (action === 'admin') updated[idx].role = UserRole.ADMIN;

    mockService.setUsers(updated);
    setUsers(updated);
    Swal.fire('Success', `User updated: ${action}`, 'success');
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">All Users</h2>
        <Select options={[{ label: 'All', value: '' }, { label: 'Active', value: 'active' }, { label: 'Blocked', value: 'blocked' }]} value={filter} onChange={(e) => setFilter(e.target.value)} className="w-48 mb-0" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map(u => (
              <tr key={u._id}>
                <td className="px-6 py-4 flex items-center">
                  <img src={u.avatar} className="h-10 w-10 rounded-full mr-3" alt="" />
                  <div><div className="text-sm font-medium">{u.name}</div><div className="text-sm text-gray-500">{u.email}</div></div>
                </td>
                <td className="px-6 py-4 capitalize">{u.role}</td>
                <td className="px-6 py-4"><StatusBadge status={u.status} /></td>
                <td className="px-6 py-4 space-x-2">
                  {u.status === UserStatus.ACTIVE ? 
                    <Button size="sm" variant="danger" onClick={() => handleAction(u._id, 'block')} className="text-xs px-2 py-1">Block</Button> :
                    <Button size="sm" variant="primary" onClick={() => handleAction(u._id, 'unblock')} className="text-xs px-2 py-1">Unblock</Button>
                  }
                  <Button size="sm" variant="secondary" onClick={() => handleAction(u._id, 'volunteer')} className="text-xs px-2 py-1">Make Vol.</Button>
                  <Button size="sm" variant="outline" onClick={() => handleAction(u._id, 'admin')} className="text-xs px-2 py-1">Make Admin</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ContentManagementPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const { user } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  
  // Blog Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [thumbnail, setThumbnail] = useState('https://picsum.photos/300/200');
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    setBlogs(mockService.getBlogs());
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newBlog: Blog = {
      _id: Date.now().toString(),
      title,
      thumbnail,
      content,
      status: 'draft'
    };
    const updated = [...blogs, newBlog];
    mockService.setBlogs(updated);
    setBlogs(updated);
    setIsAdding(false);
    setTitle(''); setContent('');
    Swal.fire('Success', 'Blog created as draft', 'success');
  };

  const handleGenerateAI = async () => {
    if (!title) return Swal.fire('Error', 'Please enter a title first', 'error');
    setLoadingAI(true);
    try {
      const generated = await generateBlogContent(title);
      setContent(generated);
      Swal.fire('AI Magic', 'Content generated successfully!', 'success');
    } catch (e) {
      Swal.fire('Error', 'Failed to generate content', 'error');
    } finally {
      setLoadingAI(false);
    }
  };

  const updateStatus = (id: string, status: 'published' | 'draft') => {
    const updated = blogs.map(b => b._id === id ? { ...b, status } : b);
    mockService.setBlogs(updated);
    setBlogs(updated);
  };

  const deleteBlog = (id: string) => {
    if (user?.role !== UserRole.ADMIN) return;
    const updated = blogs.filter(b => b._id !== id);
    mockService.setBlogs(updated);
    setBlogs(updated);
  };

  if (isAdding) {
    return (
      <div className="bg-white shadow rounded-lg p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Add New Blog</h2>
        <form onSubmit={handleCreate} className="space-y-6">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <Input label="Thumbnail URL" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} required />
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">Content</label>
              <button type="button" onClick={handleGenerateAI} disabled={loadingAI} className="flex items-center text-sm text-purple-600 hover:text-purple-800">
                {loadingAI ? <Spinner /> : <><Sparkles className="w-4 h-4 mr-1" /> Generate with Gemini AI</>}
              </button>
            </div>
            <textarea className="w-full border rounded-md p-4 h-64 font-mono text-sm" value={content} onChange={(e) => setContent(e.target.value)} required placeholder="Write your blog post here (HTML supported)..."></textarea>
          </div>
          
          <div className="flex space-x-4">
            <Button type="submit">Create Blog</Button>
            <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Content Management</h2>
        <Button onClick={() => setIsAdding(true)}>Add Blog</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map(blog => (
          <div key={blog._id} className="border rounded-lg overflow-hidden relative">
            <img src={blog.thumbnail} alt={blog.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold mb-2 text-black">{blog.title}</h3>
                <StatusBadge status={blog.status} />
              </div>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{blog.content.replace(/<[^>]+>/g, '')}</p>
              
              <div className="flex justify-end space-x-2 border-t pt-4">
                {user?.role === UserRole.ADMIN && (
                   <>
                     {blog.status === 'draft' ? (
                        <Button size="sm" variant="primary" onClick={() => updateStatus(blog._id, 'published')} className="text-xs">Publish</Button>
                     ) : (
                        <Button size="sm" variant="secondary" onClick={() => updateStatus(blog._id, 'draft')} className="text-xs">Unpublish</Button>
                     )}
                     <button onClick={() => deleteBlog(blog._id)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 className="w-5 h-5"/></button>
                   </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
