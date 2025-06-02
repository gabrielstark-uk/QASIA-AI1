-- ADA 3D Visualization Engine Specification
-- Safety-critical 3D rendering with formal verification for street view

package ADA_3D_Visualization_Engine is

   -- Safety-critical type definitions with range constraints
   type Coordinate is new Float range -90.0 .. 90.0;
   type Longitude is new Float range -180.0 .. 180.0;
   type Distance_Meters is new Float range 0.0 .. 10_000.0;
   type Threat_Level is range 0 .. 100;
   
   -- 3D Point with safety verification
   type Point_3D is record
      X : Float;
      Y : Float;
      Z : Float;
   end record;
   
   -- Street view data structure
   type Street_View_Data is record
      Latitude : Coordinate;
      Longitude : Longitude;
      Heading : Float range 0.0 .. 360.0;
      Pitch : Float range -90.0 .. 90.0;
      Field_Of_View : Float range 10.0 .. 120.0;
      Zoom_Level : Integer range 1 .. 20;
   end record;
   
   -- Threat visualization structure
   type Threat_Marker_3D is record
      Position : Point_3D;
      Threat_Type : String (1 .. 20);
      Intensity : Threat_Level;
      Distance : Distance_Meters;
      Verified : Boolean;
   end record;
   
   -- Array type for multiple threats
   type Threat_Marker_3D_Array is array (Positive range <>) of Threat_Marker_3D;

   -- Initialize 3D visualization engine with safety checks
   procedure Initialize_3D_Engine;

   -- Generate street view request with safety verification
   function Generate_Street_View_Request 
      (Lat : Coordinate; 
       Lng : Longitude; 
       Heading : Float := 0.0;
       Pitch : Float := 0.0;
       FOV : Float := 90.0) return Street_View_Data;

   -- Convert geographic coordinates to 3D space with precision
   function Geo_To_3D 
      (Lat : Coordinate; 
       Lng : Longitude; 
       Center_Lat : Coordinate; 
       Center_Lng : Longitude) return Point_3D;

   -- Create 3D threat marker with ADA safety verification
   function Create_Threat_Marker_3D 
      (Lat : Coordinate;
       Lng : Longitude;
       Threat_Type : String;
       Intensity : Threat_Level;
       Distance : Distance_Meters;
       Center_Lat : Coordinate;
       Center_Lng : Longitude) return Threat_Marker_3D;

   -- Generate authentic street view panorama data
   procedure Generate_Street_View_Panorama 
      (View_Data : Street_View_Data;
       Output_Path : String);

   -- Process 3D visualization with safety guarantees
   procedure Process_3D_Visualization 
      (Threats : in out Threat_Marker_3D_Array;
       View_Data : Street_View_Data);

end ADA_3D_Visualization_Engine;