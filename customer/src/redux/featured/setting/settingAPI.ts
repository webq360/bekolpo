import { baseApi } from '@/redux/api/baseApi';
import { IsettingData } from '@/types/setting';

export  const settingsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getSettings: builder.query<IsettingData[], void>({
            query: () => ({
                url: '/setting',
                method: 'GET',
            }),
             transformResponse: (response: { success: boolean; data: IsettingData[] }) => response.data,
        }),
    }),
});


export const { useGetSettingsQuery } = settingsApi;
