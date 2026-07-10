import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { collection, getDocs, doc, updateDoc, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import PageWrapper from '../components/layout/PageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Activity, Users, Calendar as CalendarIcon, CheckCircle, XCircle, Clock } from 'lucide-react';
import { departments, doctors } from '../data/mockData';

interface Booking {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  reason: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt?: any;
}

const AdminDashboard = () => {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New booking form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBooking, setNewBooking] = useState({
    patientName: '', email: '', phone: '', department: '', doctor: '', date: '', time: '', reason: ''
  });

  const fetchBookings = async () => {
    try {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const fetchedBookings: Booking[] = [];
      querySnapshot.forEach((doc) => {
        fetchedBookings.push({ id: doc.id, ...doc.data() } as Booking);
      });
      setBookings(fetchedBookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      await updateDoc(bookingRef, { status: newStatus });
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus as any } : b));
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status");
    }
  };

  const handleAddBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'bookings'), {
        ...newBooking,
        userId: currentUser?.uid,
        status: 'confirmed', // Admin added bookings are confirmed by default
        createdAt: serverTimestamp()
      });
      setShowAddForm(false);
      setNewBooking({ patientName: '', email: '', phone: '', department: '', doctor: '', date: '', time: '', reason: '' });
      fetchBookings(); // Refresh the list
      alert("Booking added successfully!");
    } catch (error) {
      console.error("Error adding booking:", error);
      alert("Failed to add booking");
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getDepartmentName = (id: string) => departments.find(d => d.id === id)?.name || id;
  const getDoctorName = (id: string) => doctors.find(d => d.id === id)?.name || id;

  const metrics = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
  };

  return (
    <PageWrapper className="min-h-screen bg-gray-50 pt-32 pb-20">
      <Helmet>
        <title>Admin Dashboard | FirstMed Hospitals</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage appointments and hospital operations.</p>
          </div>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'Cancel' : '+ Add New Booking'}
          </Button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Total Bookings</p>
                <h3 className="text-2xl font-bold text-gray-900">{metrics.total}</h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center mr-4">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Pending Approvals</p>
                <h3 className="text-2xl font-bold text-gray-900">{metrics.pending}</h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Confirmed</p>
                <h3 className="text-2xl font-bold text-gray-900">{metrics.confirmed}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Booking Form */}
        {showAddForm && (
          <Card className="mb-8 border-primary/20 shadow-md">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle>Add Manual Booking</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleAddBooking} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input required label="Patient Name" value={newBooking.patientName} onChange={e => setNewBooking({...newBooking, patientName: e.target.value})} />
                  <Input required label="Email" type="email" value={newBooking.email} onChange={e => setNewBooking({...newBooking, email: e.target.value})} />
                  <Input required label="Phone" value={newBooking.phone} onChange={e => setNewBooking({...newBooking, phone: e.target.value})} />
                  
                  <Select 
                    required 
                    label="Department"
                    options={[{label: 'Select', value: ''}, ...departments.map(d => ({label: d.name, value: d.id}))]}
                    value={newBooking.department} 
                    onChange={e => setNewBooking({...newBooking, department: e.target.value})} 
                  />
                  <Select 
                    label="Doctor (Optional)"
                    options={[{label: 'Any Available Doctor', value: 'any'}, ...doctors.filter(d => d.departmentId === newBooking.department).map(d => ({label: d.name, value: d.id}))]}
                    value={newBooking.doctor} 
                    onChange={e => setNewBooking({...newBooking, doctor: e.target.value})} 
                  />
                  <Input required label="Date" type="date" value={newBooking.date} onChange={e => setNewBooking({...newBooking, date: e.target.value})} />
                  <Input required label="Time" type="time" value={newBooking.time} onChange={e => setNewBooking({...newBooking, time: e.target.value})} />
                  <div className="md:col-span-2">
                    <Input required label="Reason" value={newBooking.reason} onChange={e => setNewBooking({...newBooking, reason: e.target.value})} />
                  </div>
                </div>
                <Button type="submit" className="mt-4">Save Booking</Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading bookings...</div>
            ) : bookings.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No bookings found.</div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500">
                    <th className="p-4 font-medium">Patient</th>
                    <th className="p-4 font-medium">Contact</th>
                    <th className="p-4 font-medium">Date & Time</th>
                    <th className="p-4 font-medium">Doctor</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4">
                        <div className="font-medium text-gray-900">{booking.patientName}</div>
                        <div className="text-xs text-gray-500 truncate max-w-[150px]">{booking.reason}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm text-gray-900">{booking.phone}</div>
                        <div className="text-xs text-gray-500">{booking.email}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm text-gray-900 flex items-center gap-1"><CalendarIcon className="h-3 w-3"/> {booking.date}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock className="h-3 w-3"/> {booking.time}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm font-medium text-gray-900">{getDoctorName(booking.doctor)}</div>
                        <div className="text-xs text-gray-500">{getDepartmentName(booking.department)}</div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <Select 
                          className="h-8 text-xs min-w-[120px]"
                          value={booking.status}
                          onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                          options={[
                            {label: 'Pending', value: 'pending'},
                            {label: 'Confirmed', value: 'confirmed'},
                            {label: 'Completed', value: 'completed'},
                            {label: 'Cancelled', value: 'cancelled'}
                          ]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default AdminDashboard;
