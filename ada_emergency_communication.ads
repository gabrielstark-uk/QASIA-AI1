-- Ada Emergency Communication and Alert System Specification
-- Safety-critical messaging with formal verification interface

pragma Ada_2012;
with Ada.Real_Time; use Ada.Real_Time;

package Ada_Emergency_Communication is

   -- Public types for emergency communication
   type Priority_Level is (LOW, MEDIUM, HIGH, CRITICAL, EMERGENCY);
   type Channel_Type is (SMS, EMAIL, PUSH_NOTIFICATION, VOICE_CALL, RADIO, SATELLITE);
   type Delivery_Status is (PENDING, SENT, DELIVERED, FAILED, TIMEOUT);

   -- Safety-critical initialization with formal verification
   procedure Initialize_Emergency_Communication
     with Global => (Output => (Ada_Emergency_Communication.Contact_Database,
                               Ada_Emergency_Communication.Message_Queue,
                               Ada_Emergency_Communication.Delivery_Log,
                               Ada_Emergency_Communication.System_Operational));

   -- Emergency contact management with bounds checking
   function Add_Emergency_Contact(Contact_Data : String) return Boolean
     with Pre => Contact_Data'Length > 0 and Contact_Data'Length <= 1024;

   -- Emergency alert broadcasting with delivery guarantees
   function Send_Emergency_Alert(Alert_Content : String; Alert_Priority : Priority_Level) return String
     with Pre => Alert_Content'Length > 0 and Alert_Content'Length <= 4096;

   -- Process emergency message queue with timeout handling
   procedure Process_Emergency_Queue;

   -- Generate comprehensive communication report
   procedure Generate_Communication_Report;

   -- Private implementation details hidden from interface
private

   -- Internal state management
   System_Operational : Boolean := False;
   Emergency_Mode : Boolean := False;

end Ada_Emergency_Communication;