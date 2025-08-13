import { setPostData } from './set-post-data';

export const removeCommentAsync = (requestServer, postId, id) => (dispatch) => {
  // requestServer('removePostComment', id).then((postData) => {
  requestServer('removePostComment', postId, id).then((postData) => {
    dispatch(setPostData(postData.res));
  });
};
