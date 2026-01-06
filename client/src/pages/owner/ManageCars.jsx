import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';

const ManageCars = () => {

  const { isOwner, axios, currency } = useAppContext(); 
  const [cars, setCars] = useState([]);

  const fetchOwnersCar = async () => {
    try {
      const { data } = await axios.get('/api/owner/car'); // ✅ FIX 2
      if (data.success) {
        setCars(data.cars);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post('/api/owner/toggle-car' , {carId}); 
      if (data.success) {
        toast.success(data.message);
        fetchOwnersCar();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const deleteCar = async (carId) => {
    try {

      const confirm = window.confirm("To delete this car permanently , please confirm ");

      if(!confirm){
        return null
      }
      const { data } = await axios.post('/api/owner/delete-car' , {carId}); 
      if (data.success) {
        toast.success(data.message);
        fetchOwnersCar();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (isOwner) fetchOwnersCar();
  }, [isOwner]);

  return (
    <div className="px-4 pt-10 md:px-10 w-full overflow-hidden">

      <Title
        title="Manage Cars"
        subtitle="View all listed cars, update their details, or remove them from the booking platform"
      />

      <div className="relative w-full mt-6">
        <div className="overflow-x-auto">
          <div className="min-w-[640px] md:min-w-[700px] max-w-3xl rounded-md border border-borderColor">

            <table className="w-full border-collapse text-left text-sm text-gray-600">
              <thead className="text-gray-500 bg-gray-50">
                <tr>
                  <th className="p-3 font-medium">Car</th>
                  <th className="p-3 font-medium">Category</th>
                  <th className="p-3 font-medium">Price</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {cars.map((car) => (
                  <tr key={car._id} className="border-t border-borderColor">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={car.image}
                          alt=""
                          className="w-12 h-12 rounded-md object-cover"
                        />
                        <div>
                          <p className="font-medium">
                            {car.brand} {car.model}
                          </p>
                          <p className="text-xs text-gray-500">
                            {car.seating_capacity} seats • {car.transmission}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-3">{car.category}</td>

                    <td className="p-3">
                      {currency}{car.pricePerDay} / day
                    </td>

                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          car.isAvailable
                            ? 'bg-green-100 text-green-500'
                            : 'bg-red-100 text-red-500'
                        }`}
                      >
                        {car.isAvailable ? 'Available' : 'Unavailable'}
                      </span>
                    </td>

                    <td className="p-3">
                      <div className="flex items-center justify-center gap-4">
                        <img
                          onClick={()=> toggleAvailability(car._id)}
                          src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon}
                          className="cursor-pointer"
                          alt=""
                        />
                        <img
                          onClick={()=> deleteCar(car._id)}
                          src={assets.delete_icon}
                          className="cursor-pointer"
                          alt=""
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCars;
