import Property from "../models/propertyModel.js";

// ✅ CREATE Property
export const addProperty = async (req, res) => {
  try {
    const { title, description, location, building, type, price, images } = req.body;

    const newProperty = await Property.create({
      title,
      description,
      location,
      building,
      type,
      price,
      images,
      owner: req.user._id, // comes from JWT middleware
    });

    res.status(201).json({
      message: "Property added successfully",
      property: newProperty,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to add property", error: error.message });
  }
};

// ✅ READ - Get All Properties
export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("owner", "name email");
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch properties", error: error.message });
  }
};

// ✅ READ - Get Single Property by ID
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate("owner", "name email");
    if (!property) return res.status(404).json({ message: "Property not found" });

    res.status(200).json(property);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch property", error: error.message });
  }
};

// ✅ UPDATE Property
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    // Ensure owner matches
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedProperty = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.status(200).json({
      message: "Property updated successfully",
      property: updatedProperty,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update property", error: error.message });
  }
};

// ✅ DELETE Property
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await property.deleteOne();
    res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete property", error: error.message });
  }
};
