export class News{
    constructor(title, text, tags, date){
        this.title = title;
        this.text = text;
        this.tags  = tags;
        this.date  = new Date(date);
    }

    getDateInfo(){
    const now = new Date();
        const diffMs = now - this.date;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays < 1) return "сьогодні";
        if (diffDays < 7) return `${diffDays} днi(в) тому`;
        return this.date.toLocaleDateString("uk-UA");
    }

    print(){
        document.body.innerHTML += `
        <div style="margin-bottom:10px; border-bottom:1px solid #ccc; padding-bottom:8px;">
            <p><strong>Заголовок:</strong> ${this.title}</p>
            <p><strong>Текст:</strong> ${this.text}</p>
            <p><strong>Теги:</strong> ${this.tags.join(", ")}</p>
            <p><strong>Дата:</strong> ${this.getDateInfo()}</p>
        </div>
    `;
    }
}