import { getFlight, getFlightTicket } from '../../common/services/mockDataServices';

export default {
    data: {
        flightId: 0,
        hasTicket: false,
        flightNumber: '',
        origin: '',
        destination: '',
        seat: '--',
        gate: '--',
        boardingTime: '',
        qrCode: '',
        currentIndex: 0
    },

    onInit() {
        this.loadBoardingPass();
    },

    loadBoardingPass() {
        const flight = getFlight(this.flightId);
        const ticket = getFlightTicket(this.flightId);

        if (flight && ticket?.qrCode) {
            this.hasTicket = true;
            this.flightNumber = flight.flightNumber;
            this.origin = flight.origin;
            this.destination = flight.destination;
            this.seat = ticket.seat ?? '--';
            this.gate = ticket.gate ?? '--';
            this.boardingTime = this.getBoardingTime(flight.departureDate);
            this.qrCode = ticket.qrCode;
        } else {
            this.hasTicket = false;
        }
    },

    getBoardingTime(dateStr) {
        let date = new Date(dateStr);
        let timestamp = date.getTime();
        timestamp = timestamp - (30 * 60 * 1000);
        date = new Date(timestamp);

        const h = date.getHours();
        const m = date.getMinutes();
        const hStr = h < 10 ? `0${h}` : h.toString();
        const mStr = m < 10 ? `0${m}` : m.toString();
        return `${hStr}:${mStr}`;
    },
    onPageChange(e) {
        this.currentIndex = e.index;
    }
};