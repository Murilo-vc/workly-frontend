export const getApiUrl = () => {
  const ip = sessionStorage.getItem('ip');
  const port = sessionStorage.getItem('port');

  return `http://${ip}:${port}`;
}