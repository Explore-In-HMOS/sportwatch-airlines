import router from '@ohos.router';
import { getFlight, getFlightTicket } from '../../common/services/mockDataServices';

export default {
    data: {
        flightId: 4,
        origin: '',
        destination: '',
        status: '',
        flightNumber: '',
        gate: '--',
        departureDate: '',
        arrivalDate: '',
        formattedDate: '',
        dayName: '',
        departureTime: '',
        arrivalTime: '',
        statusColor: '#8E8E93'
    },

    onInit() {
        this.loadFlightData();
    },

    loadFlightData() {
        const flight = getFlight(this.flightId);
        const ticket = getFlightTicket(this.flightId);
        if (flight) {
            this.origin = flight.origin;
            this.destination = flight.destination;
            this.status = flight.status;
            this.flightNumber = flight.flightNumber;
            this.departureDate = flight.departureDate;
            this.arrivalDate = flight.arrivalDate;

            this.gate = ticket?.gate;

            this.formattedDate = this.formatDate(this.departureDate);
            this.dayName = this.getDayName(this.departureDate);
            this.departureTime = this.formatTime(this.departureDate);
            this.arrivalTime = this.formatTime(this.arrivalDate);
            this.statusColor = this.getStatusColor(this.status);
        }
    },

    formatTime(dateStr) {
        const date = new Date(dateStr);
        const h = date.getHours();
        const m = date.getMinutes();
        const hStr = h < 10 ? `0${h}` : h.toString();
        const mStr = m < 10 ? `0${m}` : m.toString();
        return `${hStr}:${mStr}`;
    },

    formatDate(dateStr) {
        const date = new Date(dateStr);
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        const month = months[date.getMonth()];
        const day = date.getDate();
        const year = date.getFullYear();
        return `${month} ${day}, ${year}`;
    },

    getDayName(dateStr) {
        const date = new Date(dateStr);
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return days[date.getDay()];
    },

    getStatusColor(status) {
        if (status === 'On Time') {
            return '#34C759';
        }

        if (status === 'Boarding') {
            return '#007AFF';
        }

        if (status === 'Delayed') {
            return '#FF9500';
        }

        if (status === 'Departed') {
            return '#5AC8FA';
        }

        if (status === 'Arrived') {
            return '#34C759';
        }

        if (status === 'Cancelled') {
            return '#FF3B30';
        }

        return '#8E8E93';
    },

    goToBoardingPass() {
        router.replace({
            uri: 'pages/boardingPage/boardingPage',
            params: {
                flightId: this.flightId
            }
        });
    }
};