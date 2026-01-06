import Booking from "../models/Booking.js";
import Car from "../models/Car.js"

// check car availability for a given date
const checkAvailability = async (car, pickupDate, returnDate) => {
    const bookings = await Booking.find({
        car,
        pickupDate: { $lte: returnDate },
        returnDate: { $gte: returnDate }
    })
    return bookings.length === 0
}

export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const { location, pickupDate, returnDate } = req.body;

        //fetch all available cars for given location
        const cars = await Car.find({ location, isAvailable: true })

        // cars availability acc to date range
        const availbleCarsPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, pickupDate, returnDate);
            return { ...car._doc, isAvailable: isAvailable }
        })

        let availableCars = await Promise.all(availbleCarsPromises)
        availableCars = availableCars.filter(car => car.isAvailable === true)

        res.json({ success: true, availableCars })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// Api to create booking
export const createBooking = async (req, res) => {
    try {
        const { _id } = req.user;
        const { car, pickupDate, returnDate } = req.body;

        // check availability
        const isAvailable = await checkAvailability(car, pickupDate, returnDate);
        if (!isAvailable) {
            return res.json({ success: false, message: "Car is not available" });
        }

        const carData = await Car.findById(car);
        if (!carData) {
            return res.json({ success: false, message: "Car not found" });
        }

        // calculate price
        const picked = new Date(pickupDate);
        const returned = new Date(returnDate);
        const noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24));
        const price = carData.pricePerDay * noOfDays;

        await Booking.create({
            car,
            owner: carData.owner,
            user: _id,
            pickupDate,
            returnDate,
            price
        });

        res.json({ success: true, message: "Booking Created" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}


// API to list user bookings
export const getUserBookings = async (req, res) => {
    try {
        const { _id } = req.user;
        const bookings = await Booking.find({ user: _id }).populate("car").sort({
            createdAt: -1
        })
        res.json({ success: true, bookings })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// API to get Owners Bookings

export const getOwnerBookings = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.json({ success: false, message: "Unauthorised" });
    }

    const bookings = await Booking.find({ owner: req.user._id })
      .populate('car user')
      .select('-user.password')
      .sort({ createdAt: -1 });   // ✅ Mongoose sort

    res.json({ success: true, bookings });

  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};


// API to change booking status

export const changeBookingStatus = async (req, res) => {
    try {
        const { bookingId, status } = req.body;
        const { _id } = req.user;

        const booking = await Booking.findById(bookingId).populate('car');

        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        if (!booking.car) {
            return res.json({
                success: false,
                message: "Associated car no longer exists"
            });
        }

        // ✅ Use booking.owner (not booking.car.owner)
        if (booking.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        booking.status = status;
        await booking.save();

        res.json({ success: true, message: "Booking status updated" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};
