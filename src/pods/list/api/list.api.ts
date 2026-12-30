import { Member } from './list.api-model';

// GitHub atiende 60 peticiones por hora a cada conexión a internet.
// En un aula, esas 60 se reparten entre todos.
const getErrorMessage = (status: number): string => {
  switch (status) {
    case 403:
    case 429:
      return 'GitHub no admite más peticiones desde esta red por ahora. No es un fallo de la web: prueba dentro de un rato.';
    case 404:
      return 'Esa organización no existe en GitHub.';
    default:
      return `GitHub ha contestado con el error ${status}.`;
  }
};

export const getMemberList = async (organization: string): Promise<Member[]> =>
  await fetch(`https://api.github.com/orgs/${organization}/members`).then(
    (response) => {
      if (!response.ok) {
        throw new Error(getErrorMessage(response.status));
      }
      return response.json();
    }
  );
