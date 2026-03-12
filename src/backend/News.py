class News:
    link: str
    title: str
    description: str
    article_id: str
    image_url: str
    video_url: str
    source_icon: str

    def __init__(self, news_dict: dict):
        self.link = news_dict['link']
        self.title = news_dict['title']
        self.description = news_dict['description']
        self.article_id = news_dict['article_id']
        self.image_url = news_dict['image_url']
        self.video_url = news_dict['video_url']
        self.source_icon = news_dict["source_icon"]

    def genDict(self):
        return {
            "link": self.link,
            "title": self.title,
            "description": self.description,
            "article_id": self.article_id,
            "image_url": self.image_url,
            "video_url": self.video_url,
            "source_icon": self.source_icon
        }


f = {'status': 'success', 'totalResults': 1172, 'results': [
    {
        'article_id': 'beceb48f1877acbabc21d6f71b2ab92d',
        'link': 'https://vstupenky.idnes.cz/celtic-legends-turne-2026.A250925_084713_ticket_jpl',
        'title': 'Celtic Legends okouzlí diváky energií a autentičností a přenesou je do srdce Irska',
        'description': """Celtic Legends opět do Česka přivezou kousek Irska. V dubnu předvedou v Praze,
         Brně, Ostravě, Zlíně a Hradci Králové show plnou irské hudby a tance. Diváci se mohou těšit na tradiční,
         živé a velkolepé představení, která okouzlí svojí energií a autentičností.
         """,
        'image_url': 'https://1gr.cz/fotky/idnes/25/093/cl6/JPL48e4bedb2e_05_202591213956.jpg',
        'video_url': None,
        'source_icon': 'https://n.bytvi.com/idnes.png'
        }
    ],
    'nextPage': '1770704880475460078'
}