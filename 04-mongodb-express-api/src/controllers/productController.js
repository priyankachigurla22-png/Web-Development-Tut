const Product = require("../models/Product");

function normalizeTags(tags) {
  if (!Array.isArray(tags)) {
    return [];
  }

  return tags.map((tag) => String(tag).trim()).filter(Boolean);
}

function getNumberQueryValue(value, fallbackValue) {
  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) ? parsedValue : fallbackValue;
}

function getBooleanQueryValue(value) {
  if (value === undefined) {
    return undefined;
  }

  return String(value).toLowerCase() === "true";
}

function buildProductQuery(requestQuery) {
  const query = {};

  if (requestQuery.q) {
    query.$text = { $search: requestQuery.q };
  }

  if (requestQuery.category) {
    query.category = requestQuery.category;
  }

  const minPrice = getNumberQueryValue(requestQuery.minPrice, undefined);
  const maxPrice = getNumberQueryValue(requestQuery.maxPrice, undefined);

  if (minPrice !== undefined || maxPrice !== undefined) {
    query.price = {};

    if (minPrice !== undefined) {
      query.price.$gte = minPrice;
    }

    if (maxPrice !== undefined) {
      query.price.$lte = maxPrice;
    }
  }

  const inStock = getBooleanQueryValue(requestQuery.inStock);

  if (inStock !== undefined) {
    query.inStock = inStock;
  }

  return query;
}

function buildSortValue(sortBy) {
  if (sortBy === "priceAsc") {
    return { price: 1 };
  }

  if (sortBy === "priceDesc") {
    return { price: -1 };
  }

  return { createdAt: -1 };
}

async function getAllProducts(_request, response, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    response.json({ data: products, message: "Products fetched successfully" });
  } catch (error) {
    next(error);
  }
}

async function searchProducts(request, response, next) {
  try {
    const page = Math.max(Number(request.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(request.query.limit) || 10, 1), 50);
    const skip = (page - 1) * limit;
    const productQuery = buildProductQuery(request.query);
    const sortValue = buildSortValue(request.query.sort);

    const [products, total] = await Promise.all([
      Product.find(productQuery).sort(sortValue).skip(skip).limit(limit),
      Product.countDocuments(productQuery),
    ]);

    response.json({
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
      message: "Products fetched successfully",
    });
  } catch (error) {
    next(error);
  }
}

async function getProductStats(_request, response, next) {
  try {
    const [stats] = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          averagePrice: { $avg: "$price" },
          inStockCount: {
            $sum: { $cond: [{ $eq: ["$inStock", true] }, 1, 0] },
          },
        },
      },
    ]);

    const totalProducts = stats?.totalProducts || 0;

    response.json({
      data: {
        totalProducts,
        averagePrice: Number((stats?.averagePrice || 0).toFixed(2)),
        inStockCount: stats?.inStockCount || 0,
        outOfStockCount: totalProducts - (stats?.inStockCount || 0),
      },
      message: "Product stats fetched successfully",
    });
  } catch (error) {
    next(error);
  }
}

async function getProductById(request, response, next) {
  try {
    const product = await Product.findById(request.params.productId);

    if (!product) {
      return next({ status: 404, message: "Product not found" });
    }

    response.json({ data: product, message: "Product fetched successfully" });
  } catch (error) {
    next(error);
  }
}

async function createProduct(request, response, next) {
  try {
    const product = await Product.create({
      name: request.body.name,
      description: request.body.description,
      price: request.body.price,
      category: request.body.category,
      inStock: request.body.inStock,
      tags: normalizeTags(request.body.tags),
    });

    response
      .status(201)
      .json({ data: product, message: "Product created successfully" });
  } catch (error) {
    next(error);
  }
}

async function updateProduct(request, response, next) {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      request.params.productId,
      {
        ...request.body,
        tags: request.body.tags ? normalizeTags(request.body.tags) : undefined,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedProduct) {
      return next({ status: 404, message: "Product not found" });
    }

    response.json({
      data: updatedProduct,
      message: "Product updated successfully",
    });
  } catch (error) {
    next(error);
  }
}

async function deleteProduct(request, response, next) {
  try {
    const removedProduct = await Product.findByIdAndDelete(
      request.params.productId,
    );

    if (!removedProduct) {
      return next({ status: 404, message: "Product not found" });
    }

    response.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllProducts,
  searchProducts,
  getProductStats,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
