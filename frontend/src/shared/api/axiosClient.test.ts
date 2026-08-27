import axios from 'axios';
import { getApiMessage } from './axiosClient';

describe('getApiMessage', () => {
  it('distinguishes a request timeout from an offline API', () => {
    const error = new axios.AxiosError('timeout exceeded', 'ECONNABORTED');

    expect(getApiMessage(error)).toBe('The request took too long. Please try again.');
    expect(getApiMessage(error, 'OTP delivery timed out.')).toBe('OTP delivery timed out.');
  });

  it('uses the API response message when the server replied', () => {
    const error = new axios.AxiosError('Request failed', 'ERR_BAD_RESPONSE', undefined, undefined, {
      data: { message: 'Email delivery is temporarily unavailable' },
      status: 503,
      statusText: 'Service Unavailable',
      headers: {},
      config: { headers: new axios.AxiosHeaders() },
    });

    expect(getApiMessage(error)).toBe('Email delivery is temporarily unavailable');
  });
});
