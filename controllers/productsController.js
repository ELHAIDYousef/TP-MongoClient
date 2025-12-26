const { getDb } = require('../db/mongoClient');

exports.getAllProducts = async (req, res) => {
    try {
        const db = getDb();
        const { category, search, sort, page = 1, limit = 10 } = req.query;

        let query = {};
        if (category) query.category = category;
        if (search) query.title = { $regex: search, $options: 'i' };

        let sortOption = {};
        if (sort) sortOption.price = sort === 'asc' ? 1 : -1;

        const skip = (page - 1) * limit;

        const products = await db.collection('products')
            .find(query)
            .sort(sortOption)
            .skip(parseInt(skip))
            .limit(parseInt(limit))
            .toArray();

        res.json({ page, limit, data: products });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getStats = async (req, res) => {
    try {
        const db = getDb();
        const pipeline = [
            {
                $group: {
                    _id: "$category",
                    avgPrice: { $avg: "$price" },
                    totalStock: { $sum: "$stock" },
                    productCount: { $sum: 1 }
                }
            },
            { $sort: { avgPrice: -1 } }
        ];

        const stats = await db.collection('products').aggregate(pipeline).toArray();
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};