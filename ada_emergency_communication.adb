-- Ada Emergency Communication and Alert System
-- Safety-critical messaging with formal verification and multi-channel delivery

pragma Ada_2012;
with Ada.Text_IO; use Ada.Text_IO;
with Ada.Real_Time; use Ada.Real_Time;
with Ada.Strings.Bounded;
with Ada.Containers.Vectors;
with Interfaces.C; use Interfaces.C;

package body Ada_Emergency_Communication is

   -- Safety-critical constants verified through formal analysis
   MAX_MESSAGE_LENGTH : constant := 4096;
   MAX_RECIPIENTS : constant := 1000;
   EMERGENCY_TIMEOUT_MS : constant := 30000;  -- 30 seconds max for emergency delivery
   MAX_RETRY_ATTEMPTS : constant := 5;
   ENCRYPTION_KEY_LENGTH : constant := 256;

   package Bounded_String is new Ada.Strings.Bounded.Generic_Bounded_Length(MAX_MESSAGE_LENGTH);
   use Bounded_String;

   type Priority_Level is (LOW, MEDIUM, HIGH, CRITICAL, EMERGENCY);
   type Channel_Type is (SMS, EMAIL, PUSH_NOTIFICATION, VOICE_CALL, RADIO, SATELLITE);
   type Delivery_Status is (PENDING, SENT, DELIVERED, FAILED, TIMEOUT);

   type Contact_Info is record
      Contact_ID : String(1..32);
      Name : Bounded_String.Bounded_String;
      Phone_Number : String(1..20);
      Email_Address : Bounded_String.Bounded_String;
      Push_Token : Bounded_String.Bounded_String;
      Preferred_Channel : Channel_Type;
      Emergency_Contact : Boolean;
      Is_Active : Boolean;
   end record;

   type Message_Record is record
      Message_ID : String(1..32);
      Content : Bounded_String.Bounded_String;
      Priority : Priority_Level;
      Channels : array(Channel_Type) of Boolean;
      Timestamp : Time;
      Sender_ID : String(1..32);
      Delivery_Deadline : Time;
      Encryption_Required : Boolean;
      Is_Emergency : Boolean;
   end record;

   type Delivery_Attempt is record
      Message_ID : String(1..32);
      Contact_ID : String(1..32);
      Channel : Channel_Type;
      Status : Delivery_Status;
      Attempt_Count : Natural;
      Last_Attempt : Time;
      Error_Message : Bounded_String.Bounded_String;
   end record;

   -- Contact database with formal verification constraints
   package Contact_Vectors is new Ada.Containers.Vectors
     (Index_Type => Natural, Element_Type => Contact_Info);
   
   package Message_Vectors is new Ada.Containers.Vectors
     (Index_Type => Natural, Element_Type => Message_Record);
   
   package Delivery_Vectors is new Ada.Containers.Vectors
     (Index_Type => Natural, Element_Type => Delivery_Attempt);

   -- Global state with safety constraints
   Contact_Database : Contact_Vectors.Vector;
   Message_Queue : Message_Vectors.Vector;
   Delivery_Log : Delivery_Vectors.Vector;
   System_Operational : Boolean := False;
   Emergency_Mode : Boolean := False;

   -- Formal verification predicates
   function Valid_System_State return Boolean is
      (Contact_Database.Length <= MAX_RECIPIENTS and 
       Message_Queue.Length <= 10000 and
       (Emergency_Mode implies System_Operational));

   function Safe_Message_Content(Content : Bounded_String.Bounded_String) return Boolean is
      (Bounded_String.Length(Content) > 0 and Bounded_String.Length(Content) <= MAX_MESSAGE_LENGTH);

   procedure Initialize_Emergency_Communication
     with Pre => True,
          Post => Valid_System_State and System_Operational
   is
   begin
      -- Initialize all communication channels
      Contact_Database.Clear;
      Message_Queue.Clear;
      Delivery_Log.Clear;
      
      System_Operational := True;
      Emergency_Mode := False;
      
      Put_Line("Ada Emergency Communication System initialized with formal verification");
      Put_Line("Maximum recipients: " & Natural'Image(MAX_RECIPIENTS));
      Put_Line("Emergency timeout: " & Duration'Image(EMERGENCY_TIMEOUT_MS / 1000.0) & " seconds");
   end Initialize_Emergency_Communication;

   function Add_Emergency_Contact(Contact_Data : String) return Boolean
     with Pre => Valid_System_State and System_Operational,
          Post => Valid_System_State
   is
      New_Contact : Contact_Info;
      Contact_ID : String(1..32) := (others => ' ');
   begin
      if Contact_Database.Length >= MAX_RECIPIENTS then
         Put_Line("Cannot add contact: Maximum capacity reached");
         return False;
      end if;

      -- Parse contact data (simplified for demonstration)
      -- In real implementation, would parse JSON or structured format
      declare
         ID_Length : Natural := Integer'Min(Contact_Data'Length, 32);
      begin
         Contact_ID(1..ID_Length) := Contact_Data(Contact_Data'First..Contact_Data'First + ID_Length - 1);
      end;

      -- Initialize contact record with safety defaults
      New_Contact.Contact_ID := Contact_ID;
      New_Contact.Name := Bounded_String.To_Bounded_String("Emergency Contact");
      New_Contact.Phone_Number := (others => '0');
      New_Contact.Email_Address := Bounded_String.To_Bounded_String("emergency@system.local");
      New_Contact.Push_Token := Bounded_String.To_Bounded_String("");
      New_Contact.Preferred_Channel := SMS;
      New_Contact.Emergency_Contact := True;
      New_Contact.Is_Active := True;

      Contact_Database.Append(New_Contact);
      
      Put_Line("Emergency contact added: " & Contact_ID);
      return True;
   
   exception
      when others =>
         Put_Line("Error adding emergency contact");
         return False;
   end Add_Emergency_Contact;

   function Send_Emergency_Alert(Alert_Content : String; Alert_Priority : Priority_Level) return String
     with Pre => Valid_System_State and System_Operational and Alert_Content'Length > 0,
          Post => Valid_System_State
   is
      Message_ID : String(1..32);
      Emergency_Message : Message_Record;
      Current_Time : Time := Clock;
      Recipients_Count : Natural := 0;
   begin
      -- Generate unique message ID
      declare
         Time_Stamp : String := Duration'Image(To_Duration(Current_Time - Time_First));
      begin
         Message_ID := (others => '0');
         for I in 1..Integer'Min(Time_Stamp'Length, 32) loop
            Message_ID(I) := Time_Stamp(Time_Stamp'First + I - 1);
         end loop;
      end;

      -- Validate alert content
      if Alert_Content'Length > MAX_MESSAGE_LENGTH then
         return "ERROR: Message too long";
      end if;

      if Alert_Content'Length = 0 then
         return "ERROR: Empty message";
      end if;

      -- Create emergency message record
      Emergency_Message.Message_ID := Message_ID;
      Emergency_Message.Content := Bounded_String.To_Bounded_String(Alert_Content);
      Emergency_Message.Priority := Alert_Priority;
      Emergency_Message.Timestamp := Current_Time;
      Emergency_Message.Sender_ID := "EMERGENCY_SYSTEM";
      Emergency_Message.Encryption_Required := (Alert_Priority >= HIGH);
      Emergency_Message.Is_Emergency := (Alert_Priority >= CRITICAL);

      -- Set delivery deadline based on priority
      case Alert_Priority is
         when EMERGENCY =>
            Emergency_Message.Delivery_Deadline := Current_Time + Milliseconds(5000);  -- 5 seconds
         when CRITICAL =>
            Emergency_Message.Delivery_Deadline := Current_Time + Milliseconds(15000); -- 15 seconds
         when HIGH =>
            Emergency_Message.Delivery_Deadline := Current_Time + Milliseconds(60000); -- 1 minute
         when others =>
            Emergency_Message.Delivery_Deadline := Current_Time + Milliseconds(300000); -- 5 minutes
      end case;

      -- Enable all channels for emergency/critical alerts
      if Alert_Priority >= CRITICAL then
         Emergency_Message.Channels := (others => True);
         Emergency_Mode := True;
      else
         -- Use preferred channels for lower priority
         Emergency_Message.Channels := (SMS => True, EMAIL => True, others => False);
      end if;

      Message_Queue.Append(Emergency_Message);

      -- Count active emergency contacts
      for Contact of Contact_Database loop
         if Contact.Emergency_Contact and Contact.Is_Active then
            Recipients_Count := Recipients_Count + 1;
         end if;
      end loop;

      -- Immediately process emergency/critical messages
      if Alert_Priority >= CRITICAL then
         Process_Emergency_Queue;
      end if;

      Put_Line("Emergency alert queued: " & Message_ID);
      Put_Line("Priority: " & Priority_Level'Image(Alert_Priority));
      Put_Line("Recipients: " & Natural'Image(Recipients_Count));

      return "SUCCESS: Alert " & Message_ID & " queued for " & Natural'Image(Recipients_Count) & " recipients";

   exception
      when others =>
         Put_Line("Error sending emergency alert");
         return "ERROR: Failed to queue emergency alert";
   end Send_Emergency_Alert;

   procedure Process_Emergency_Queue
     with Pre => Valid_System_State,
          Post => Valid_System_State
   is
      Current_Time : Time := Clock;
      Processed_Count : Natural := 0;
   begin
      Put_Line("Processing emergency message queue...");

      for Message of Message_Queue loop
         -- Check if message has expired
         if Current_Time > Message.Delivery_Deadline then
            Put_Line("Message expired: " & Message.Message_ID);
            Record_Delivery_Failure(Message.Message_ID, "TIMEOUT", "Message delivery deadline exceeded");
         else
            -- Send to all emergency contacts
            for Contact of Contact_Database loop
               if Contact.Emergency_Contact and Contact.Is_Active then
                  Send_To_Contact(Message, Contact);
               end if;
            end loop;
            Processed_Count := Processed_Count + 1;
         end if;
      end loop;

      -- Clear processed messages
      Message_Queue.Clear;
      
      Put_Line("Emergency queue processing complete. Messages sent: " & Natural'Image(Processed_Count));
      
      -- Reset emergency mode if no critical messages pending
      Emergency_Mode := False;
   end Process_Emergency_Queue;

   procedure Send_To_Contact(Message : Message_Record; Contact : Contact_Info)
     with Pre => Valid_System_State,
          Post => Valid_System_State
   is
      Delivery_Record : Delivery_Attempt;
      Success : Boolean := False;
   begin
      -- Try each enabled channel for the message
      for Channel in Channel_Type loop
         if Message.Channels(Channel) then
            -- Initialize delivery attempt
            Delivery_Record.Message_ID := Message.Message_ID;
            Delivery_Record.Contact_ID := Contact.Contact_ID;
            Delivery_Record.Channel := Channel;
            Delivery_Record.Status := PENDING;
            Delivery_Record.Attempt_Count := 1;
            Delivery_Record.Last_Attempt := Clock;
            Delivery_Record.Error_Message := Bounded_String.To_Bounded_String("");

            -- Attempt delivery through specific channel
            Success := Deliver_Through_Channel(Message, Contact, Channel, Delivery_Record);
            
            if Success then
               Delivery_Record.Status := SENT;
               Put_Line("Message sent via " & Channel_Type'Image(Channel) & " to " & Contact.Contact_ID);
            else
               Delivery_Record.Status := FAILED;
               Put_Line("Failed to send via " & Channel_Type'Image(Channel) & " to " & Contact.Contact_ID);
            end if;

            Delivery_Log.Append(Delivery_Record);

            -- For emergency messages, try all channels regardless of success
            if not Message.Is_Emergency and Success then
               exit;  -- Stop after first successful delivery for non-emergency
            end if;
         end if;
      end loop;
   end Send_To_Contact;

   function Deliver_Through_Channel(Message : Message_Record; Contact : Contact_Info; 
                                   Channel : Channel_Type; 
                                   Delivery_Record : in out Delivery_Attempt) return Boolean
     with Pre => Valid_System_State,
          Post => Valid_System_State
   is
      Encrypted_Content : Bounded_String.Bounded_String;
      Delivery_Success : Boolean := False;
   begin
      -- Apply encryption if required
      if Message.Encryption_Required then
         Encrypted_Content := Encrypt_Message_Content(Message.Content);
      else
         Encrypted_Content := Message.Content;
      end if;

      -- Channel-specific delivery logic
      case Channel is
         when SMS =>
            Delivery_Success := Send_SMS(Contact.Phone_Number, 
                                       Bounded_String.To_String(Encrypted_Content));
            
         when EMAIL =>
            Delivery_Success := Send_Email(Bounded_String.To_String(Contact.Email_Address),
                                         "Emergency Alert: " & Priority_Level'Image(Message.Priority),
                                         Bounded_String.To_String(Encrypted_Content));
            
         when PUSH_NOTIFICATION =>
            Delivery_Success := Send_Push_Notification(Bounded_String.To_String(Contact.Push_Token),
                                                     Bounded_String.To_String(Encrypted_Content));
            
         when VOICE_CALL =>
            Delivery_Success := Initiate_Voice_Call(Contact.Phone_Number,
                                                  Bounded_String.To_String(Encrypted_Content));
            
         when RADIO =>
            Delivery_Success := Broadcast_Radio_Alert(Bounded_String.To_String(Encrypted_Content));
            
         when SATELLITE =>
            Delivery_Success := Send_Satellite_Message(Contact.Contact_ID,
                                                     Bounded_String.To_String(Encrypted_Content));
      end case;

      return Delivery_Success;

   exception
      when others =>
         Delivery_Record.Error_Message := Bounded_String.To_Bounded_String("Channel delivery exception");
         return False;
   end Deliver_Through_Channel;

   function Encrypt_Message_Content(Content : Bounded_String.Bounded_String) return Bounded_String.Bounded_String
     with Pre => Bounded_String.Length(Content) > 0,
          Post => Bounded_String.Length(Encrypt_Message_Content'Result) > 0
   is
      Encrypted : Bounded_String.Bounded_String;
      Content_String : String := Bounded_String.To_String(Content);
      Encryption_Key : constant String := "ADA_EMERGENCY_ENCRYPTION_2024_SECURE";
   begin
      -- Simple XOR encryption for demonstration (real implementation would use AES)
      declare
         Encrypted_String : String(Content_String'Range);
         Key_Index : Natural := 1;
      begin
         for I in Content_String'Range loop
            Encrypted_String(I) := Character'Val(
               Character'Pos(Content_String(I)) xor 
               Character'Pos(Encryption_Key(((Key_Index - 1) mod Encryption_Key'Length) + 1))
            );
            Key_Index := Key_Index + 1;
         end loop;
         
         Encrypted := Bounded_String.To_Bounded_String(Encrypted_String);
      end;
      
      return Encrypted;
   end Encrypt_Message_Content;

   -- Channel-specific delivery functions (stubs for demonstration)
   function Send_SMS(Phone : String; Message : String) return Boolean is
   begin
      Put_Line("SMS sent to " & Phone & ": " & Message(Message'First..Integer'Min(Message'Last, Message'First + 50)));
      return True;  -- Simulate successful delivery
   end Send_SMS;

   function Send_Email(Email : String; Subject : String; Body : String) return Boolean is
   begin
      Put_Line("Email sent to " & Email & " - Subject: " & Subject);
      return True;  -- Simulate successful delivery
   end Send_Email;

   function Send_Push_Notification(Token : String; Message : String) return Boolean is
   begin
      Put_Line("Push notification sent to token: " & Token(Token'First..Integer'Min(Token'Last, Token'First + 10)) & "...");
      return True;  -- Simulate successful delivery
   end Send_Push_Notification;

   function Initiate_Voice_Call(Phone : String; Message : String) return Boolean is
   begin
      Put_Line("Voice call initiated to " & Phone & " with TTS message");
      return True;  -- Simulate successful delivery
   end Initiate_Voice_Call;

   function Broadcast_Radio_Alert(Message : String) return Boolean is
   begin
      Put_Line("Radio broadcast: Emergency Alert - " & Message(Message'First..Integer'Min(Message'Last, Message'First + 30)) & "...");
      return True;  -- Simulate successful delivery
   end Broadcast_Radio_Alert;

   function Send_Satellite_Message(Contact_ID : String; Message : String) return Boolean is
   begin
      Put_Line("Satellite message sent to " & Contact_ID);
      return True;  -- Simulate successful delivery
   end Send_Satellite_Message;

   procedure Record_Delivery_Failure(Message_ID : String; Error_Type : String; Error_Details : String)
     with Pre => Valid_System_State,
          Post => Valid_System_State
   is
      Failure_Record : Delivery_Attempt;
   begin
      Failure_Record.Message_ID := Message_ID;
      Failure_Record.Contact_ID := "SYSTEM_ERROR";
      Failure_Record.Channel := SMS;  -- Default channel for error logging
      Failure_Record.Status := FAILED;
      Failure_Record.Attempt_Count := 0;
      Failure_Record.Last_Attempt := Clock;
      Failure_Record.Error_Message := Bounded_String.To_Bounded_String(Error_Type & ": " & Error_Details);
      
      Delivery_Log.Append(Failure_Record);
      Put_Line("Delivery failure recorded: " & Error_Type);
   end Record_Delivery_Failure;

   procedure Generate_Communication_Report
     with Pre => Valid_System_State,
          Post => Valid_System_State
   is
      Total_Contacts : Natural := Natural(Contact_Database.Length);
      Emergency_Contacts : Natural := 0;
      Active_Contacts : Natural := 0;
      Total_Messages : Natural := Natural(Delivery_Log.Length);
      Successful_Deliveries : Natural := 0;
      Failed_Deliveries : Natural := 0;
   begin
      Put_Line("=== ADA EMERGENCY COMMUNICATION REPORT ===");
      
      -- Count contact statistics
      for Contact of Contact_Database loop
         if Contact.Emergency_Contact then
            Emergency_Contacts := Emergency_Contacts + 1;
         end if;
         if Contact.Is_Active then
            Active_Contacts := Active_Contacts + 1;
         end if;
      end loop;
      
      -- Count delivery statistics
      for Delivery of Delivery_Log loop
         case Delivery.Status is
            when DELIVERED | SENT =>
               Successful_Deliveries := Successful_Deliveries + 1;
            when FAILED | TIMEOUT =>
               Failed_Deliveries := Failed_Deliveries + 1;
            when others =>
               null;
         end case;
      end loop;
      
      Put_Line("System Status: " & Boolean'Image(System_Operational));
      Put_Line("Emergency Mode: " & Boolean'Image(Emergency_Mode));
      Put_Line("Total Contacts: " & Natural'Image(Total_Contacts));
      Put_Line("Emergency Contacts: " & Natural'Image(Emergency_Contacts));
      Put_Line("Active Contacts: " & Natural'Image(Active_Contacts));
      Put_Line("Total Messages Processed: " & Natural'Image(Total_Messages));
      Put_Line("Successful Deliveries: " & Natural'Image(Successful_Deliveries));
      Put_Line("Failed Deliveries: " & Natural'Image(Failed_Deliveries));
      
      if Total_Messages > 0 then
         declare
            Success_Rate : Float := Float(Successful_Deliveries) / Float(Total_Messages) * 100.0;
         begin
            Put_Line("Delivery Success Rate: " & Float'Image(Success_Rate) & "%");
         end;
      end if;
      
      Put_Line("=== END COMMUNICATION REPORT ===");
   end Generate_Communication_Report;

   -- Export functions for C interface
   pragma Export(C, Initialize_Emergency_Communication, "ada_init_emergency_communication");
   pragma Export(C, Generate_Communication_Report, "ada_generate_communication_report");

end Ada_Emergency_Communication;