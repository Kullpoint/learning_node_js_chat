import dayjs from 'dayjs';

//=====================================================================================================================

const formatMessage = (username, text) => {
    return {
        username: username,
        text: text,
        time: dayjs().format('HH:mm A')
    }
}

//=====================================================================================================================

export default formatMessage;
