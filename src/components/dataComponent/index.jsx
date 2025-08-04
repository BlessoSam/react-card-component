const cardData = [
    {
        id: 1,
        name: "Mahendra Singh Dhoni",
        img: "https://tse2.mm.bing.net/th/id/OIP.pQUv3ahuLY39ldx1mHzw8QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        bigImg: "https://wallpaperaccess.com/full/1281433.jpg",
        description: "Mahendra Singh Dhoni is one of the most iconic figures in cricket. Known for his calm leadership, explosive batting, and sharp wicketkeeping, Dhoni led India to victories in the 2007 T20 World Cup, 2011 ODI World Cup, and 2013 Champions Trophy. His helicopter shot and cool decision-making under pressure earned him global respect.Mahendra Singh Dhoni is one of the most iconic figures in cricket. Known for his calm leadership, explosive batting, and sharp wicketkeeping, Dhoni led India to victories in the 2007 T20 World Cup, 2011 ODI World Cup, and 2013 Champions Trophy. His helicopter shot and cool decision-making under pressure earned him global respect.Mahendra Singh Dhoni is one of the most iconic figures in cricket. Known for his calm leadership, explosive batting, and sharp wicketkeeping, Dhoni led India to victories in the 2007 T20 World Cup, 2011 ODI World Cup, and 2013 Champions Trophy. His helicopter shot and cool decision-making under pressure earned him global respect."
    },
    {
        id: 2,
        name: "Virat Kohli",
        img: "https://wallpapers.com/images/hd/cute-virat-kohli-jofl0v6grajz01jl.jpg",
        bigImg: "https://static.independent.co.uk/2023/11/15/17/15-bcd2ce2ebf3247c6947c8d69f1f0ee17.jpg",
        description: "Virat Kohli is an Indian batting legend and former captain, known for his aggression, consistency, and passion. He has the most centuries in ODIs and is among the top run-scorers in all formats. A fierce competitor, he led India to multiple ICC finals and consistently dominated world cricket with his intensity and skill."
    },
    {
        id: 3,
        name: "Rohit Sharma",
        img: "https://tse1.mm.bing.net/th/id/OIP.1475JHHRNNemW7FoXJz-7wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        bigImg: "https://savedaughters.com/public/ckimages/ck_1648811901.jpg",
        description: "Rohit Sharma is known for his elegant batting and incredible ability to score big. The only player to score three double centuries in ODIs, Rohit has also led Mumbai Indians to multiple IPL titles. As captain of India’s white-ball teams, he brings calm authority and brilliant tactical thinking to the field."
    },
    {
        id: 4,
        name: "Sachin Tendulkar",
        img: "https://th.bing.com/th/id/R.5c0f263d42d12981948cb90a396a0f73?rik=jWLmbfP%2b2tPfGg&riu=http%3a%2f%2ftodaybirthday.in%2fwp-content%2fuploads%2f2019%2f06%2fSachin-tendulkar-7infi.jpg&ehk=2hjusz31KNrbpK%2bSYOS0AHeKY0JpSgBxEpy5dOfbvwM%3d&risl=&pid=ImgRaw&r=0",
        bigImg: "https://www.hindustantimes.com/ht-img/img/2023/04/24/550x309/PTI04-23-2023-000079B-0_1682339869886_1682339945777.jpg",
        description: "Sachin Tendulkar, revered as the 'God of Cricket', is the highest run scorer in international cricket. He has 100 international centuries to his name and inspired generations with his impeccable technique and humility. He was part of the 2011 World Cup-winning team and is a true icon of Indian sport."
    },
    {
        id: 5,
        name: "Yuvraj Singh",
        img: "https://img.jagranjosh.com/imported/images/E/Articles/yujraj-singh-records.jpg",
        bigImg: "https://images.tv9bangla.com/wp-content/uploads/2022/12/YUVRAJ-SINGH-ROAR.jpg",
        description: "Yuvraj Singh is a flamboyant all-rounder known for his six sixes in an over and match-winning knocks in the 2007 T20 World Cup and 2011 ODI World Cup. A fearless left-handed batsman and effective bowler, he inspired millions with his comeback from cancer to international cricket."
    },
    {
        id: 6,
        name: "Suresh Raina",
        img: "https://tse4.mm.bing.net/th/id/OIP.5G7-zf2XSYH_8x35_NhfrwHaGL?rs=1&pid=ImgDetMain&o=7&rm=3",
        bigImg: "https://th.bing.com/th/id/R.be8233279644a6d43a8a80f3eee2bb6e?rik=v0PlJke7qFvJTw&riu=http%3a%2f%2fwww.sportsradiointerviews.com%2fwp-content%2fuploads%2f2020%2f02%2fSuresh-Raina-best-performances-in-T20s.jpg&ehk=mOzu2XpW4vFqNUi7hGbDGKUHYrKbSXTtZDdiOTtkHZ8%3d&risl=&pid=ImgRaw&r=0",
        description: "Suresh Raina was a dynamic left-handed batsman and outstanding fielder, crucial to India’s limited-overs success. He was part of the 2011 World Cup-winning squad and was one of the first Indian players to score centuries in all formats. His contributions to Chennai Super Kings made him a fan favorite."
    },
    {
        id: 7,
        name: "Ravichandran Ashwin",
        img: "https://tse2.mm.bing.net/th/id/OIP.YfyvpJ6-bfo69NEuqkvnKwAAAA?w=474&h=266&rs=1&pid=ImgDetMain&o=7&rm=3",
        bigImg: "https://tse2.mm.bing.net/th/id/OIP.EgSei9CL_3ftkQS9FyceCwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Ravichandran Ashwin is a masterful off-spinner and an intelligent cricketer. With multiple Test centuries and over 400 wickets, Ashwin has been pivotal in India’s Test dominance, especially at home. He’s known for his variations, strategic thinking, and ability to adapt across conditions."
    },
    {
        id: 8,
        name: "Ravindra Jadeja",
        img: "https://wallpapers.com/images/hd/happy-ravindra-jadeja-wn1zeq0cqyhb2o5x.jpg",
        bigImg: "https://imgeng.jagran.com/images/2023/nov/RJADJEA1700127903469.jpg",
        description: "Ravindra Jadeja is a premier all-rounder known for his accurate left-arm spin, quick scoring, and stunning fielding. A match-winner in all formats, Jadeja has often turned games with both bat and ball. His presence brings balance to the Indian side, and his agility in the field is unmatched."
    },
    {
        id: 9,
        name: "Jasprit Bumrah",
        img: "https://tse1.mm.bing.net/th/id/OIP.tRRXyEByebM-gWBElBnuSQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
        bigImg: "https://tse3.mm.bing.net/th/id/OIP.gP_ofqWkqpQCec1t8euwngHaER?rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Jasprit Bumrah is India’s premier fast bowler, known for his unorthodox action, deadly yorkers, and calm under pressure. He has played a crucial role in India's victories in all formats and is one of the top fast bowlers globally. His ability to bowl at the death makes him invaluable."
    },
    {
        id: 10,
        name: "KL Rahul",
        img: "https://www.bollywoodbiography.in/wp-content/uploads/2021/11/kl-rahul-1.jpg",
        bigImg: "https://tse3.mm.bing.net/th/id/OIP.-dGEwA1J1YNJzrNUi_7k7gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "KL Rahul is a stylish right-handed batsman and wicketkeeper known for his adaptability and timing. He has played crucial roles in Tests, ODIs, and T20s for India, often switching roles between opener and middle-order batsman. His calm presence and ability to accelerate make him a modern-day asset."
    }
];

export default cardData;
