# 🗺️ Floor Plan Builder - Usage Guide

## ✨ Feature Added Successfully!

Aapke admin panel mein ab **Advanced Floor Plan Builder** feature integrate ho gaya hai!

## 📍 Kahan Milega?

### **Option 1: Organizer Dashboard se**
```
1. Organizer Dashboard pe jao
2. "Halls & Floor Plans" tab pe click karo
3. Left side se koi hall select karo
4. Top pe 2 tabs dikhenge:
   - 📐 "Rooms & Zones" (existing)
   - 🗺️ "Floor Plan Designer" (NEW! - yahan click karo)
```

### **Option 2: Direct Navigation**
```
Sidebar → Halls & Zones → Select Hall → Floor Plan Designer Tab
```

## 🎨 Floor Plan Designer Features

### **1. Custom Shapes** ⬡
- **Polygon:** Click karke apne custom irregular shapes banao
  - Canvas pe points click karo
  - Right-click ya "Finish Polygon" se complete karo
- **Circle:** Perfect circular areas
- **Ellipse:** Oval shapes

### **2. Rich Text Overlays** 📝
- **Text Label:** Simple directional labels
- **Heading:** Large bold headings
- **Info Box:** Text with background color

### **3. Text Properties** ✍️
- Font Size: 10px - 48px
- Font Weight: Normal, Semi-Bold, Bold, Extra Bold
- Text Color: Any color
- Background Color: Optional
- Rotation: -180° to +180°
- Alignment: Left, Center, Right
- Style: Normal, Italic
- Multi-line: Use `\n` for new lines

### **4. Decorative Elements** 🎨
**9 Categories:**
- 🚪 Entry/Exit: Gates, Doors, Emergency Exits
- 🚻 Facilities: Toilets (M/F/Accessible)
- 🌳 Nature: Trees, Plants, Fountains
- 🪑 Furniture: Chairs, Tables, Benches, Sofas
- 🏛️ Infrastructure: Pillars, Walls, Stairs, Elevators
- 🛣️ Pathways: Roads, Pathways, Walkways
- 🔧 Utilities: Water Cooler, Dustbin, Fire Extinguisher, First Aid
- ℹ️ Info Points: Info Desk, Reception, Security
- 🚗 Parking: Parking Spaces, VIP Parking

## 🎯 Workflow

### **Step 1: Create Hall**
```
Halls & Zones → New Hall → Enter dimensions
```

### **Step 2: Design Floor Plan**
```
Select Hall → Floor Plan Designer Tab
```

### **Step 3: Add Elements (Order matters!)**
```
1. First: Roads & Pathways (background)
2. Second: Decorative elements (trees, furniture, etc.)
3. Third: Custom shapes (zones, areas)
4. Fourth: Text overlays (labels, signs)
5. Last: Rooms & Zones tab se conference rooms add karo
```

### **Step 4: Add Booths**
```
"Floor & Booth Management" section se booths add karo
Booths will appear on top of your floor plan
```

## 🖱️ Controls

### **Drawing Polygon:**
1. Click "⬡ Polygon" button from palette
2. Canvas pe har point pe click karo
3. Right-click canvas pe to finish
4. Or "Finish Polygon" button click karo

### **Adding Text:**
1. Click any text type from "📝 Text Overlays"
2. Text will appear on canvas
3. Double-click text to edit properties

### **Moving Elements:**
1. Click and drag any element
2. Auto-snaps to grid for alignment

### **Editing Properties:**
1. Double-click any element
2. Edit modal will open
3. Change size, color, rotation, text, etc.

### **Deleting Elements:**
1. Single click to select element
2. Small red circle appears (delete button)
3. Click red circle to delete

## 💡 Pro Tips

✅ **Layer Order:** Elements drawn first appear at bottom
✅ **Snap to Grid:** Elements automatically align
✅ **Multi-line Text:** Use `\n` in text: `Hall A\nMain Area`
✅ **Rotation:** Use negative values for counter-clockwise
✅ **Custom Colors:** Edit any element to change colors
✅ **Label Everything:** Add labels to shapes for clarity
✅ **Save Progress:** Changes auto-save when you edit

## 📊 Example Floor Plan

```
Layout Order (Bottom to Top):
1. Road (horizontal gray strip)
2. Pathway (vertical gray strip)
3. Trees & Plants (decorative)
4. Furniture (chairs, benches)
5. Facilities (toilets, info desk)
6. Custom Zones (polygon areas)
7. Text Labels (directions, names)
8. Rooms/Zones (conference areas)
9. Booths (exhibition stalls)
```

## 🎨 Design Best Practices

1. **Start with Infrastructure:**
   - Add roads and pathways first
   - These form the base layer

2. **Add Context:**
   - Place toilets, exits, security near edges
   - Add info desks at strategic points

3. **Zone Organization:**
   - Use custom shapes for different areas
   - Color-code zones (VIP, General, etc.)

4. **Clear Signage:**
   - Add rotated text for directional signs
   - Use bold headings for section names
   - Info boxes for important announcements

5. **Visual Hierarchy:**
   - Lighter colors for backgrounds
   - Brighter colors for important areas
   - Text contrast for readability

## 🔧 Technical Details

**Files Modified:**
- `HallsZonesManager.tsx` - Added Floor Plan Designer tab
- `AdvancedFloorMapBuilder.tsx` - New component
- `types/index.ts` - Extended FloorElement interface
- `mockData.ts` - Added example elements

**Components:**
- `AdvancedFloorMapBuilder` - Main floor designer
- `FloorMapBuilder` - Basic version (also available)
- `FloorBoothManagement` - Booth management

## 🚀 Next Steps

1. ✅ Create halls
2. ✅ Design floor plan
3. ✅ Add decorative elements
4. ✅ Add text overlays
5. ✅ Add zones/rooms
6. ✅ Add booths
7. ✅ Preview and publish!

---

## ❓ FAQ

**Q: Can I upload an image as floor plan?**
A: Currently not supported, but you can recreate any shape using polygons!

**Q: How to change element color?**
A: Double-click element → Edit color in modal

**Q: Text not showing?**
A: Check text color contrasts with background

**Q: Polygon not closing?**
A: Need at least 3 points. Right-click to finish.

**Q: How to rotate text?**
A: Double-click text → Set rotation angle (-180 to +180)

**Q: Can I draw curved paths?**
A: Use multiple polygon points for curves, or ellipse shapes

---

Ab aap **kisi bhi shape ka floor map** bana sakte hain! 🎉
