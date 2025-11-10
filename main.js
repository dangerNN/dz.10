import {News} from './news.js';
const news1 = new News("Праздник первого снега", "Сегодня в нашем городе выпал первый снег этого сезона. Жители радуются и готовятся к зимним развлечениям.",["first_snow", "первый снег"], "2024-11-15");
const news2 = new News("Открытие нового парка", "В центре города открылся новый парк с современными игровыми площадками и зонами отдыха для всей семьи.",["новый парк", "открытие"], "2024-11-10");
const news3 = new News("Концерт классической музыки", "В местном концертном зале состоится выступление известного оркестра с программой из произведений Бетховена и Моцарта.",["концерт", "классическая музыка"], "2024-11-20");

news1.print();
news2.print();
news3.print();

import {NewsFeed} from './newsFeed.js';
const feed = new NewsFeed();
feed.addNews(news1);
feed.addNews(news2);
feed.addNews(news3);

feed.printAll();

feed.sortByDate();
feed.printAll();

feed.searchByTag("открытие").forEach(n => n.print());

feed.removeNews(1);
feed.printAll();
