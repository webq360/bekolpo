import { baseApi } from "@/redux/api/baseApi";

const brandApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllBrands: builder.query<any, void>({
      query: () => ({
        url: "/brand",
        method: "GET",
      }),
      transformResponse: (response: { data: any }) => response.data,
    }),
    getSingleBrand: builder.query<any, string>({
      query: (id) => ({
        url: `/brand/${id}`,
        method: "GET",
      }),
      transformResponse: (response: { data: any }) => response.data,
    }),
    getProductsByBrand: builder.query<any, string>({
      query: (id) => ({
        url: `/brand/products/${id}`,
        method: "GET",
      }),
      transformResponse: (response: { data: any }) => response.data,
    }),
    createBrand: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/brand/create-brand",
        method: "POST",
        body: formData,
      }),
    }),
    updateBrand: builder.mutation<any, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/brand/update-brand/${id}`,
        method: "PATCH",
        body: formData,
      }),
      transformResponse: (response: { data: any }) => response.data,
    }),
    deleteBrand: builder.mutation<any, string>({
      query: (id) => ({
        url: `/brand/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllBrandsQuery,
  useGetSingleBrandQuery,
  useLazyGetSingleBrandQuery,
  useGetProductsByBrandQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
} = brandApi;
