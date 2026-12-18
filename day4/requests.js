class FetchService {
  async get(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      return await response.json();
    } catch (error) {
      throw new Error(error);
    }
  }
}

class XmlHTTPRequestService {
  get(url) {
    const { promise, resolve, reject } = Promise.withResolvers();
    const xhr = new XMLHttpRequest();

    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        reject(new Error(xhr.responseText));
      }
      try {
        const responseData = JSON.parse(xhr.responseText);
        resolve(responseData);
      } catch (error) {
        reject(error);
      }
    };

    xhr.onerror = () => {
      reject(new Error('Произошла ошибка при выполнении запроса'));
    };
    xhr.open('GET', url);
    xhr.send();
    return promise;
  }
}

// В задании нужно создать сласс контроллер
// Но по факту это сервис, поэтому такое название
class HackerNewsApiService {
  constructor(httpService, baseUrl = 'https://hacker-news.firebaseio.com/v0') {
    this._httpService = httpService;
    this._baseUrl = baseUrl;
  }

  async get(url) {
    const fullUrl = url.startsWith('http') ? url : this._baseUrl + url;
    return await this._httpService.get(fullUrl);
  }

  async getUser(username) {
    return await this.get(`/user/${username}.json`);
  }

  async getItem(itemId) {
    return await this.get(`/item/${itemId}.json`);
  }

  // ...И т.д.
}

const hackerNewsApiServiceWithFetch = new HackerNewsApiService(
  new FetchService()
);
const hackerNewsApiServiceWithXMLHTTPRequest = new HackerNewsApiService(
  new XmlHTTPRequestService()
);

hackerNewsApiServiceWithFetch
  .getUser('jl')
  .then(response => {
    console.log('User log:');
    console.log(response);
  })
  .catch(error => {
    console.error(error);
  });

hackerNewsApiServiceWithXMLHTTPRequest
  .getItem('8863')
  .then(response => {
    console.log('Item log:');
    console.log(response);
  })
  .catch(error => {
    console.error(error);
  });
