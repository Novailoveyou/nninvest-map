package com.krno.synchroniser;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.text.SimpleDateFormat;
import java.util.Date;

@Component
public class Logger {

    public enum LoggerType{
        debug(2), verbose(1), silent(0);

        Integer priority;

        LoggerType(Integer priority){
            this.priority = priority;
        }

        public Integer value(){
            return this.priority;
        }
    }

    @Value("${logging.type}")
    String loggingType;

    public LoggerType getType(){
        switch (loggingType){
            case "debug":       return LoggerType.debug;
            case "verbose":     return LoggerType.verbose;
        }
        return LoggerType.silent;
    }

    private SimpleDateFormat formatter = new SimpleDateFormat("dd.MM.yyyy HH:mm:ss");

    private void print(String str, LoggerType type){
        if(str != null) {
            if (type.priority <= getType().priority) {
                String prefix = "";
                if (str.charAt(0) == '\n') {
                    str = str.substring(1);
                    prefix = "\n";
                }
                String message = String.format("%s%s | %s", prefix, formatter.format(new Date()), str);
                System.out.println(message);
            }
        }
    }

    //TYPES OF LOGGING :
    //debug -> verbose -> silent

    public final void debug(String pattern, Object ... args){
        print(String.format(pattern, args), LoggerType.debug);
    }

    public final void debug(Boolean condition, String pattern, String ... args){
        if(condition) debug(pattern, args);
    }

    public final void debug(String message){
        print(message, LoggerType.debug);
    }

    public final void debug(Boolean condition, String message){
        if(condition) debug(message);
    }

    public final void message(String pattern, String ... args){
        print(String.format(pattern, args), LoggerType.verbose);
    }

    public final void message(String message){
        print(message, LoggerType.verbose);
    }

    public final void error(String pattern, String ... args){
        print(String.format("->\t" + pattern, args), LoggerType.silent);
    }

    public final void error(String message){
        print("->\t" + message, LoggerType.silent);
    }

    public final void trace(String pattern, String ... args){
        print(String.format(pattern, args), LoggerType.silent);
    }

    public final void trace(String message){
        print(message, LoggerType.silent);
    }

    public void debug(Object object) throws IllegalAccessException {
        if(getType() == Logger.LoggerType.debug){
            Field[] fields = object.getClass().getFields();
            for(Field field : fields){
                Object data = field.get(object);
                debug("\t\t\t%s : %s",field.getName(), data == null ? "NULL" : data.toString());
            }
        }
    }
}

