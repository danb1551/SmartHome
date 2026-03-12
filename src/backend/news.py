import requests
import dotenv
import os
from newsdataapi import NewsDataApiClient
from News import News

dotenv.load_dotenv(".env")

API_KEY = os.environ.get("NEWS_API_KEY")

def getNews(countries: list=None, languages: list=None, image: bool=True, video: bool=False, priority: str=""):
    news: News = []
    """Popis
    
    Keyword arguments:
    priority -- str: top...
    Return: return_description
    url = "https://newsdata.io/api/1/latest? 
    apikey=pub_12a346f66746490d8d1f1bda3233336d
    &timezone=europe/prague
    &prioritydomain=top
    &image=1
    &video=1"
    """
    
    url = f"https://newsdata.io/api/1/latest?apikey={API_KEY}"
    if countries == None:
        url += "&country=cz,de,pl,sk,us"
    else:
        url += "&country="
        for country in countries:
            url += country
            url += country + ("," if (countries[(len(countries) - 1)] == country) else "")

    if languages == None:
        url += "&language=cs"
    else:
        url += "&language="
        for language in languages:
            url += language
            url += language + ("," if (languages[(len(languages) - 1)] == language) else "")

    url += f"&image={int(image)}"
    url += f"&video={int(video)}"

    response = requests.get(url)
    data = response.json()
    if data['status'] == "success":
        results = data["results"]
        for result in results:
            new_news = News(result)
            news.append(new_news)
    return news
    
def getNewsThroughtNewsData(query: str="po", country: str="cz", language: str="cs"):
    api = NewsDataApiClient(apikey=API_KEY)
    response = api.latest_api(q=query, country=country, language=language)
    return response

if __name__ == "__main__":
    print(API_KEY)
    for i in getNews():
        print(i.genDict())