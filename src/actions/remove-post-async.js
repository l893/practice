// export const removePostAsync = (requestServer, id) => (dispatch) =>
export const removePostAsync = (requestServer, id) => () =>
  requestServer('removePost', id);
