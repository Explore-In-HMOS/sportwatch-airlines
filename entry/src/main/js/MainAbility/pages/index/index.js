import router from '@ohos.router';

export default {
    data: {
        title: ''
    },
    onInit() {
        console.info('--- FLIGHT DEBUG START ---');

    },

    goFlightStatus() {
        router.replace({
            uri: 'pages/flightStatus/flightStatus'
        });
    }

};
