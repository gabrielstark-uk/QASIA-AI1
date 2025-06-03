-- Ada Biometric Authentication and Security System Specification
-- Formal verification and safety-critical biometric processing interface

pragma Ada_2012;
with Ada.Real_Time; use Ada.Real_Time;

package Ada_Biometric_Security is

   -- Public types for biometric authentication
   type Security_Level is (LOW, MEDIUM, HIGH, CRITICAL);
   type Authentication_Result is (SUCCESS, FAILURE, TIMEOUT, HARDWARE_ERROR);
   
   -- Safety-critical initialization with formal verification
   procedure Initialize_Biometric_System
     with Global => (Output => (Ada_Biometric_Security.User_DB, 
                               Ada_Biometric_Security.Active_Users,
                               Ada_Biometric_Security.System_Locked));

   -- Biometric authentication with bounds checking
   function Authenticate_User(User_ID : String; Biometric_Sample : String; 
                            Biometric_Type : String) return Authentication_Result
     with Pre => User_ID'Length <= 32 and Biometric_Sample'Length > 0;

   -- User registration with template verification
   function Register_User(User_ID : String; Biometric_Sample : String; 
                         Biometric_Type : String; Level : Security_Level) return Boolean
     with Pre => User_ID'Length <= 32;

   -- Security reporting and audit trail
   procedure Generate_Security_Report;

   -- Administrative system unlock
   function Unlock_System(Admin_Key : String) return Boolean;

   -- Private implementation details hidden from interface
private
   
   type Biometric_Template is array (1 .. 256) of Float;
   
   type Biometric_Data is record
      User_ID : String (1 .. 32);
      Template : Biometric_Template;
      Security_Level : Security_Level;
      Last_Updated : Time;
      Attempt_Count : Natural;
      Is_Valid : Boolean;
   end record;

   type User_Database is array (1 .. 1000) of Biometric_Data;
   
   User_DB : User_Database;
   Active_Users : Natural := 0;
   System_Locked : Boolean := False;

end Ada_Biometric_Security;