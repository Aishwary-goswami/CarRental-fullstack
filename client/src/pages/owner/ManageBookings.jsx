import React, { useEffect, useState } from 'react'
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';
import { motion } from 'motion/react'
const ManageBookings = () => {

  const { currency, axios } = useAppContext();
  const [bookings, setBookings] = useState([]);


  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/owner');
      data.success ? setBookings(data.bookings) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post('/api/bookings/change-status', { bookingId, status });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="px-4 pt-10 md:px-10 w-full overflow-hidden">
      <Title
        title={"Manage Bookings"}
        subtitle={
          "Track all customer bookings, approve or cancel requests, and manage booking status"
        }
      />

      {/* Scroll container (same pattern as ManageCars) */}
      <div className="relative w-full mt-6">
        <div className="overflow-x-auto">
          <div className="min-w-[800px] max-w-4xl rounded-md border border-borderColor">
            <table className="w-full border-collapse text-left text-sm text-gray-600">
              <thead className="text-gray-500 bg-gray-50">
                <tr>
                  <th className="p-3 font-medium">Car</th>
                  <th className="p-3 font-medium">Date Range</th>
                  <th className="p-3 font-medium">Total</th>
                  <th className="p-3 font-medium">Payment</th>
                  <th className="p-3 font-medium text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking, index) => (
                  <motion.tr
                    initial={{ opacity: 0 , y: 20 }}
                    animate={{ opacity: 1 , y:30}}
                    transition={{ duration: 0.1*index, delay: 0.4}}
                    key={index}
                    className="border-t border-borderColor text-gray-500"
                  >
                    {/* Car */}
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={booking.car.image}
                          alt=""
                          className="w-12 h-12 rounded-md object-cover"
                        />
                        <p className="font-medium whitespace-nowrap">
                          {booking.car.brand} {booking.car.model}
                        </p>
                      </div>
                    </td>

                    {/* Date Range */}
                    <td className="p-3 whitespace-nowrap">
                      {booking.pickupDate.split('T')[0]} <br />
                      to {booking.returnDate.split('T')[0]}
                    </td>

                    {/* Total */}
                    <td className="p-3 whitespace-nowrap">
                      {currency}{booking.price}
                    </td>

                    {/* Payment */}
                    <td className="p-3">
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-xs whitespace-nowrap">
                        Offline
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-3 text-center">
                      {booking.status === 'pending' ? (
                        <select
                          onChange={e => changeBookingStatus(booking._id, e.target.value)}
                          value={booking.status}
                          className="px-2 py-1.5 text-gray-500 border border-borderColor rounded-md outline-none"
                        >
                          <option value="pending">pending</option>
                          <option value="cancelled">cancelled</option>
                          <option value="confirmed">confirmed</option>
                        </select>
                      ) : (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${booking.status === "confirmed"
                            ? "bg-green-100 text-green-500"
                            : "bg-red-100 text-red-500"
                            }`}
                        >
                          {booking.status}
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ManageBookings;
