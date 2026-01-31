import { mockFlights } from '../../common/services/mockData';
import router from '@ohos.router';

export default {
    data: {
        flights: []
    },
    onInit() {
        this.flights = mockFlights.map(item => {
            return {
                ...item,
                displayDate: this.formatMyDate(item.departureDate)
            };
        });
    },
    formatMyDate(dateStr) {
        if (!dateStr) {
            return '';
        };
        const date = new Date(dateStr);

        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

        const month = months[date.getMonth()];
        const day = date.getDate();
        const year = date.getFullYear();

        return `${month} ${day}, ${year}`;
    },
    onShow() {
        if (this.$refs.listObj) {
            this.$refs.listObj.rotation({ focus: true });
        }
    },
    goFlightDetail(id) {
        router.replace({
            uri: 'pages/flightDetail/flightDetail',
            params: {
                flightId: id
            }
        });
    }
};