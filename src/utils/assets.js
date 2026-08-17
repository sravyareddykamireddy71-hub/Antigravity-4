/**
 * Resolves media asset paths (images and audio) safely for both development
 * and production builds in Create React App.
 */
export const getAssetUrl = (path) => {
  if (!path) return '';

  // Already a web URL or data URI
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }

  // Extract the clean filename if an absolute or relative path was provided
  const filename = path.replace(/\\/g, '/').split('/').pop();

  const publicUrl = process.env.PUBLIC_URL || '';
  return `${publicUrl}/${filename}`;
};
