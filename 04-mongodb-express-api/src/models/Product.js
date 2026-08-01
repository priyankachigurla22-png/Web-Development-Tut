const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  },
);

// Useful indexes make the search and category filters feel closer to a production system.
productSchema.index({ name: "text", description: "text", category: "text" });

productSchema.virtual("label").get(function label() {
  return `${this.name} - $${this.price}`;
});

module.exports = mongoose.model("Product", productSchema);
