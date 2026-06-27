const GOOGLE_API_KEY = "AIzaSyC-p0Ie-2EbI3nesct07ByBfTQLePcYuA4";

export async function buscarCoordenadas(endereco) {
  try {
    const url =
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(endereco)}&key=${GOOGLE_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (
      data.status === "OK" &&
      data.results &&
      data.results.length > 0
    ) {
      const resultado = data.results[0];

      return {
        sucesso: true,
        enderecoFormatado: resultado.formatted_address,
        latitude: resultado.geometry.location.lat,
        longitude: resultado.geometry.location.lng,
      };
    }

    return {
      sucesso: false,
      erro: data.status,
    };
  } catch (erro) {
    return {
      sucesso: false,
      erro: erro.message,
    };
  }
}