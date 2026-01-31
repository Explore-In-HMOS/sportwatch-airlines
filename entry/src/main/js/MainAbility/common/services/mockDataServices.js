import { mockFlights, mockFlightTickets } from './mockData';

function getFlight(id) {
    let result = null;
    mockFlights.some(function(flight) {
        if (flight.id === id) {
            result = flight;
            return true;
        }
        return false;
    });
    return result;
}

function getFlightTicket(flightId) {
    let result = null;
    mockFlightTickets.some(function(ticket) {
        if (ticket.flightId === flightId) {
            result = ticket;
            return true;
        }
        return false;
    });
    return result;
}

export { getFlight, getFlightTicket };
