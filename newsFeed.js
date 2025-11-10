import {News} from "./news.js";

export class NewsFeed {
    constructor() {
        this.newsList = [];
    }
    get count(){
        return this.newsList.length;
    }
    addNews(news) {
        if (news instanceof News) {
            this.newsList.push(news);
        }
        else {
            throw new Error("неправельный объект новости");
        }
    }
    removeNews(index) {
        if (index >= 0 && index < this.newsList.length) {
            this.newsList.splice(index, 1);
        }
        else {
            throw new Error("Неправельный индекс");
        }
    }
    sortByDate() {
        this.newsList.sort((a, b) => b.date - a.date);
    }
    searchByTag(tag) {
        return this.newsList.filter(news => news.tags.includes(tag));
    }
    printAll() {
        this.newsList.forEach(news => news.print());
    }
}